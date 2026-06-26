
import fs from "fs/promises";
import path from "path";
import MarkdownViewerWrapper from "@/components/markdown-viewer/MarkdownViewerWrapper";

export default async function Page() {
  const filePath = path.join(process.cwd(), "public/md-examples/README.md");
  const markdown = await fs.readFile(filePath, "utf-8");

  return (
    <div className="bg-white">
       <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center lg:max-w-none mb-8 pt-16">
            <h2 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
              Validación de logs en tests con JUnit 5, Spring Boot y Logback (ListAppender)
            </h2>
            <p className="mt-2 text-lg/8 text-gray-600"></p>
          </div>
        <div className="mx-auto max-w-9xl">
          {/* Contenido Markdown */}
          <div className="">
            <MarkdownViewerWrapper content={markdown} />
          </div>
        </div>
      </div>
    </div>
  );
}