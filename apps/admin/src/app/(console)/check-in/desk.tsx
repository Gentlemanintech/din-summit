"use client";
import jsQR from "jsqr";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { checkIn, type CheckInView } from "../participants/actions";

type Person = { id: number; name: string; organisation: string; reference: string; arrived: string | null };

export function CheckInDesk({ people, arrived }: { people: Person[]; arrived: number }) {
  const router = useRouter();
  const [result, setResult] = useState<CheckInView | null>(null);
  const [q, setQ] = useState("");
  const [scanning, setScanning] = useState(false);
  const [camError, setCamError] = useState("");
  const [pending, start] = useTransition();
  const video = useRef<HTMLVideoElement>(null);
  const last = useRef({ code: "", at: 0 });

  const run = useCallback(
    (input: { pass: string } | { id: number }) =>
      start(async () => {
        const r = await checkIn(input);
        setResult(r);
        if (navigator.vibrate) navigator.vibrate(r.ok && !r.already ? 80 : [60, 60, 60]);
        router.refresh();
      }),
    [router],
  );

  // Refresh counts every 20 seconds, so two phones at the door stay in step.
  useEffect(() => {
    const t = setInterval(() => router.refresh(), 20_000);
    return () => clearInterval(t);
  }, [router]);

  useEffect(() => {
    if (!scanning) return;
    let stream: MediaStream | null = null;
    let frame = 0;
    let stopped = false;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const tick = () => {
      if (stopped) return;
      const v = video.current;
      if (v && ctx && v.readyState >= 2) {
        const w = Math.min(640, v.videoWidth);
        const h = Math.round((v.videoHeight / v.videoWidth) * w);
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(v, 0, 0, w, h);
        const hit = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
        const now = Date.now();
        // The same pass held in front of the camera shouldn't check in twice a second.
        if (hit?.data && (hit.data !== last.current.code || now - last.current.at > 4000)) {
          last.current = { code: hit.data, at: now };
          run({ pass: hit.data });
        }
      }
      frame = requestAnimationFrame(tick);
    };
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "environment" }, audio: false })
      .then((s) => {
        if (stopped) return s.getTracks().forEach((t) => t.stop());
        stream = s;
        if (video.current) {
          video.current.srcObject = s;
          void video.current.play();
        }
        frame = requestAnimationFrame(tick);
      })
      .catch(() => {
        setCamError("The camera isn't available. Allow camera access for this site, or find people by name below.");
        setScanning(false);
      });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [scanning, run]);

  const matches = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return people.filter((p) => p.name.toLowerCase().includes(t) || p.organisation.toLowerCase().includes(t) || p.reference.toLowerCase().includes(t)).slice(0, 12);
  }, [q, people]);

  const total = people.length;
  return (
    <div className="checkin">
      <div className="checkin-counts" aria-live="polite">
        <div><strong>{arrived}</strong><span>arrived</span></div>
        <div><strong>{total - arrived}</strong><span>still to come</span></div>
        <div><strong>{total}</strong><span>confirmed</span></div>
      </div>

      {result && (
        <div className={`checkin-result ${result.ok ? (result.already ? "warn" : "ok") : "bad"}`} role="status">
          <strong>{result.ok ? (result.already ? `Already checked in at ${result.at}` : "Checked in") : "Not admitted"}</strong>
          {result.name && <span className="who">{result.name}</span>}
          {result.organisation && <span>{result.organisation}</span>}
          {result.ok ? <span className="tiny">{result.reference}{result.already && result.by ? ` · by ${result.by}` : ""}</span> : <span>{result.message}</span>}
        </div>
      )}

      <div className="card pad">
        {scanning ? (
          <>
            <video ref={video} className="checkin-video" muted playsInline aria-label="Camera view for scanning entry passes" />
            <button className="btn secondary" style={{ width: "100%", marginTop: 10 }} onClick={() => setScanning(false)}>Stop scanning</button>
          </>
        ) : (
          <button className="btn" style={{ width: "100%", padding: "16px" }} onClick={() => {
              if (!navigator.mediaDevices) return setCamError("This browser can't use the camera here (it needs a secure https address). Find people by name below.");
              setCamError("");
              setScanning(true);
            }}>Scan an entry pass</button>
        )}
        {camError && <p className="tiny" style={{ color: "var(--danger)", margin: "10px 0 0" }}>{camError}</p>}
      </div>

      <div className="card pad">
        <label htmlFor="find" style={{ fontWeight: 800, display: "block", marginBottom: 6 }}>No pass? Find them</label>
        <input id="find" className="input" placeholder="Name, organisation or reference" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        {matches.length > 0 && (
          <ul className="checkin-list">
            {matches.map((p) => (
              <li key={p.id}>
                <span>
                  <strong>{p.name}</strong>
                  <span className="tiny muted">{p.organisation} · {p.reference}</span>
                </span>
                {p.arrived ? <span className="chip live">Arrived {p.arrived}</span> : <button className="btn small" disabled={pending} onClick={() => run({ id: p.id })}>Check in</button>}
              </li>
            ))}
          </ul>
        )}
        {q.trim().length >= 2 && matches.length === 0 && <p className="tiny muted" style={{ margin: "10px 0 0" }}>No one with a confirmed place matches. Check the spelling, or look in Participants.</p>}
      </div>
    </div>
  );
}
