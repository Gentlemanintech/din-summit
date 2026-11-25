"use client";
import { useEffect, useState, type ReactNode } from "react";
import { AuthStateType } from "@sanity/sdk";
import {
  ResourceProvider,
  SanityApp,
  useAuthState,
  useHandleAuthCallback,
  useLogOut,
} from "@sanity/sdk-react";
const config = { projectId: "5zfa1v0o", dataset: "production" };
// Keep the SDK instance outside SanityApp so standalone sign-in can use the
// project's providers without the SDK's dashboard-oriented login redirect.
export function EditorAuth({ children }: { children: ReactNode }) {
  return (
    <ResourceProvider
      {...config}
      fallback={<p className="editor-loading">Checking your Sanity session…</p>}
    >
      <AuthGate>{children}</AuthGate>
    </ResourceProvider>
  );
}
function AuthCallback() {
  const handleCallback = useHandleAuthCallback();
  const [error, setError] = useState(false);
  useEffect(() => {
    let mounted = true;
    void handleCallback()
      .then((url) => {
        if (url) {
          const next = new URL(url, window.location.href);
          if (next.origin === window.location.origin)
            window.history.replaceState(null, "", next.href);
        }
      })
      .catch(() => {
        if (mounted) setError(true);
      });
    return () => {
      mounted = false;
    };
  }, [handleCallback]);
  return (
    <p className="editor-loading" role={error ? "alert" : "status"}>
      {error
        ? "Sign-in could not be completed. Reload the editor and try again."
        : "Completing your Sanity sign-in…"}
    </p>
  );
}
function AuthGate({ children }: { children: ReactNode }) {
  const state = useAuthState();
  const logout = useLogOut();
  if (state.type === AuthStateType.LOGGING_IN) return <AuthCallback />;
  if (state.type === AuthStateType.LOGGED_IN)
    return (
      <SanityApp
        config={[config]}
        fallback={<p className="editor-loading">Opening your draft…</p>}
      >
        {children}
      </SanityApp>
    );
  if (state.type === AuthStateType.ERROR)
    return (
      <div className="editor-loading" role="alert">
        <h2>Your session needs attention.</h2>
        <p>Please sign in again to access the DIN draft.</p>
        <button onClick={() => void logout()}>Reset sign-in</button>
      </div>
    );
  return <SignIn />;
}
function SignIn() {
  function login(provider: string) {
    const url = new URL(`https://api.sanity.io/v1/auth/login/${provider}`);
    url.searchParams.set("origin", `${window.location.origin}/hero`);
    url.searchParams.set("type", "stampedToken");
    url.searchParams.set("withSid", "true");
    window.location.assign(url.href);
  }
  return (
    <div className="editor-signin">
      <div>
        <p className="editor-eyebrow">DIN / Editorial workspace</p>
        <h1>
          A stronger story.
          <br />
          Starts here.
        </h1>
        <p>
          Manage the homepage hero, shape each highlight and review your draft
          before it goes live.
        </p>
        <div className="editor-signin__buttons">
          <button onClick={() => login("google")}>
            Continue with Google <span>↗</span>
          </button>
          <button onClick={() => login("github")}>
            Continue with GitHub <span>↗</span>
          </button>
          <button onClick={() => login("sanity")}>
            Continue with email <span>↗</span>
          </button>
        </div>
        <small>
          Use the Sanity account with access to the DIN project.
          <br />
          Edits save as drafts. Publishing requires review and your Sanity
          permissions.
        </small>
      </div>
      <div className="editor-signin__art">
        <span>THE FIRST IMPRESSION</span>
        <h2>
          One platform.
          <br />
          Lasting impact.
        </h2>
        <p>
          HERO WORKSPACE <span>01 / DIN</span>
        </p>
      </div>
    </div>
  );
}
