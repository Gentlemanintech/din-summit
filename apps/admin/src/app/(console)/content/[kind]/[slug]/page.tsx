import { notFound } from "next/navigation";
import { docId } from "@din/content";
import { requirePage } from "@/lib/session";
import { can } from "@/lib/permissions";
import { isCollection } from "@/lib/content-admin";
import { EditorFor } from "@/components/editor-page";

export default async function ItemPage({ params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  const me = await requirePage("content.edit");
  if (!isCollection(kind)) notFound();
  return <EditorFor id={docId(kind, slug)} kind={kind} canPublish={can(me.role, "content.publish")} />;
}
