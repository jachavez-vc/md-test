"use client";

import dynamic from "next/dynamic";

const MarkdownViewer = dynamic(
  () => import("./MarkdownViewer"),
  { ssr: false }
);

interface Props {
  content: string;
}

export default function MarkdownViewerWrapper({ content }: Props) {
  return <MarkdownViewer content={content} />;
}
