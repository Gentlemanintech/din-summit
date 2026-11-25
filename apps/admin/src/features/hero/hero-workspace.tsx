"use client";
import dynamic from "next/dynamic";
const HeroEditor = dynamic(() => import("./hero-editor"), {
  ssr: false,
  loading: () => (
    <div className="editor-loading" role="status">
      Loading the hero workspace…
    </div>
  ),
});
export function HeroWorkspace() {
  return <HeroEditor />;
}
