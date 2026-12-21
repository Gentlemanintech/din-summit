import { getContent } from "@/lib/content";
import { PreviewHost } from "./host";

export const metadata = { title: "Preview", robots: { index: false, follow: false } };

export default async function PreviewPage({ searchParams }: { searchParams: Promise<{ path?: string }> }) {
  const { path } = await searchParams;
  const { c, today } = await getContent();
  const adminOrigin = new URL(process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://127.0.0.1:3334").origin;
  return <PreviewHost base={c} today={today} adminOrigin={adminOrigin} initialPath={path?.startsWith("/") ? path : "/"} />;
}
