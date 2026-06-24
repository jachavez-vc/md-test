/*
import fs from "fs/promises";
import path from "path";
import MarkdownViewer from "@/components/markdown-viewer/MarkdownViewer";

export default async function Page() {
  const filePath = path.join(process.cwd(), "public/md-examples/Programación reactiva.md");
  const markdown = await fs.readFile(filePath, "utf-8");

  return <MarkdownViewer content={markdown} />;
}
  */

import fs from "fs/promises";
import path from "path";
import MarkdownViewer from "@/components/markdown-viewer/MarkdownViewer";

export default async function Page() {
  const res = await fetch(
    "https://raw.githubusercontent.com/jachavez-vc/md-test/main/README.md",
    {
      cache: "no-store",
    }
  );

  const markdown = await res.text();

  //return <MarkdownViewer content={markdown} />;
  return (
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-none mb-8 pt-16">
          <h2 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
            Markdown Example from URL github
          </h2>
          <p className="mt-2 text-lg/8 text-gray-600"></p>
        </div>
        <div className="mx-auto max-w-7xl">
          {/* Contenido Markdown */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white  shadow-sm p-6 md:p-10">
            <MarkdownViewer content={markdown} />
          </div>
        </div>
      </div>
  );
}