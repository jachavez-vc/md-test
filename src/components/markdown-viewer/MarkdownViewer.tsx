"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import Mermaid from "./Mermaid";
import { visit } from "unist-util-visit";

import SyntaxHighlighter from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/hljs";

// Plugin rehype para extraer <pre> de dentro de <p>
function rehypeUnwrapPre() {
  return (tree: any) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'p' && parent && typeof index === 'number') {
        const preNodes: any[] = [];
        const otherNodes: any[] = [];
        
        // Separar <pre> del resto del contenido
        node.children.forEach((child: any) => {
          if (child.type === 'element' && child.tagName === 'pre') {
            preNodes.push(child);
          } else {
            otherNodes.push(child);
          }
        });
        
        // Si encontramos <pre> dentro de <p>, extraerlos
        if (preNodes.length > 0) {
          if (otherNodes.length > 0) {
            // Mantener <p> con el contenido no-pre e insertar pre después
            node.children = otherNodes;
            parent.children.splice(index + 1, 0, ...preNodes);
          } else {
            // Si solo hay pre, reemplazar el <p> con ellos
            parent.children.splice(index, 1, ...preNodes);
          }
        }
      }
    });
  };
}

interface Props {
  content: string;
}

export default function MarkdownViewer({ content }: Props) {
  const [isClient] = useState(typeof window !== "undefined");

  // Renderizado seguro para evitar mismatch SSR/cliente
  if (!isClient) {
    return (
      <article className="prose prose-slate dark:prose-invert max-w-none">
        <div className="text-gray-500">Cargando contenido...</div>
      </article>
    );
  }

  return (
    <article 
      className="prose prose-slate dark:prose-invert max-w-none"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeUnwrapPre,
          [rehypeRaw, { passThrough: ['element'] }],
          [rehypeSanitize, {
            allowed: [
              'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'span', 'a',
              'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
              'ul', 'ol', 'li',
              'blockquote', 'pre', 'code',
              'div', 'section', 'article',
              'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
              'hr', 'dd', 'dt', 'dl'
            ],
            attributes: {
              a: ['href', 'title'],
              img: ['src', 'alt', 'title', 'width', 'height', 'style', 'maxHeight', 'className'],
              '*': ['className', 'id', 'style', 'align']
            }
          }]
        ]}
        skipHtml={false}
        components={{
          p(props) {
            const { children } = props;
            return <p>{children}</p>;
          },
          pre(props) {
            const { children } = props;
            return <pre>{children}</pre>;
          },
          img(props) {
            const { src, alt, title } = props;
            
            let imageSrc = typeof src === 'string' ? src : "";
            
            if (imageSrc && !imageSrc.startsWith("http") && !imageSrc.startsWith("/")) {
              imageSrc = `/${imageSrc}`;
            }

            return (
              <img
                src={imageSrc}
                alt={alt || "Imagen"}
                title={title}
                className="my-6 mx-auto max-w-full h-auto rounded-lg shadow-md"
              />
            );
          },
          code(props) {
            const { children, className } = props;

            const match = /language-(\w+)/.exec(className || "");

            if (match?.[1] === "mermaid") {
              return <Mermaid chart={String(children)} />;
            }

            return (
              <SyntaxHighlighter
                language={match?.[1] || "text"}
                style={dracula}
                className="rounded-lg !bg-zinc-900 !p-4 !my-4"
                showLineNumbers
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}