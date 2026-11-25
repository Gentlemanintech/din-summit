"use client";
import { Suspense } from "react";
import {
  useDocuments,
  useDocumentProjection,
  type DocumentHandle,
} from "@sanity/sdk-react";
import { homeHandle, posterUrl } from "./types";
export function AssetLibrary({
  onSelect,
}: {
  onSelect: (ref: string) => Promise<void>;
}) {
  const { data, hasMore, loadMore, isPending } = useDocuments({
    projectId: homeHandle.projectId,
    dataset: homeHandle.dataset,
    documentType: "sanity.imageAsset",
    batchSize: 12,
    orderings: [{ field: "_createdAt", direction: "desc" }],
  });
  return (
    <div className="asset-library">
      <div className="asset-library__grid">
        {data.map((doc) => (
          <Suspense key={doc.documentId} fallback={<span>Loading image…</span>}>
            <AssetChoice doc={doc} onSelect={onSelect} />
          </Suspense>
        ))}
      </div>
      {!data.length && <p>No images yet. Upload your first image above.</p>}
      {hasMore && (
        <button disabled={isPending} onClick={loadMore}>
          Load more images
        </button>
      )}
    </div>
  );
}
function AssetChoice({
  doc,
  onSelect,
}: {
  doc: DocumentHandle;
  onSelect: (ref: string) => Promise<void>;
}) {
  const { data } = useDocumentProjection<{ originalFilename?: string }>({
    ...doc,
    projection: "{originalFilename}",
  });
  const src = posterUrl({
    _type: "image",
    asset: { _type: "reference", _ref: doc.documentId },
  });
  return (
    <button
      className="asset-choice"
      onClick={() => void onSelect(doc.documentId)}
      title={data?.originalFilename || "Select image"}
    >
      <span
        style={{
          backgroundImage: src ? `url("${src}?w=220&fit=max")` : undefined,
        }}
      />
      <small>{data?.originalFilename || "Image"}</small>
    </button>
  );
}
