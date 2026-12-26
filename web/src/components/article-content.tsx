import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ClickableImage } from "@/components/article-image";
import { CodeBlock } from "@/components/publication/code-block";

// Server component: code is highlighted here so no highlighter ships to the browser.
export function ArticleContent({ content }: { content: string }) {
  return (
    <div className="prose-article mt-10 max-w-2xl">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Avoid invalid <p><button/></p> nesting that breaks click handlers.
          p: ({ node, children }) => {
            const hasImage = node?.children?.some(
              (child) => child.type === "element" && child.tagName === "img",
            );
            if (hasImage) return <div className="my-4">{children}</div>;
            return <p>{children}</p>;
          },
          pre: ({ node, children }) => {
            const code = node?.children[0];
            if (code?.type !== "element" || code.tagName !== "code") return <pre>{children}</pre>;
            const source = code.children.map((child) => (child.type === "text" ? child.value : "")).join("");
            const classes = Array.isArray(code.properties.className) ? code.properties.className : [];
            const lang = classes.map(String).find((name) => name.startsWith("language-"));
            return <CodeBlock code={source} lang={lang?.slice("language-".length)} />;
          },
          img: ({ src, alt }) => {
            if (typeof src !== "string" || !src) return null;
            return (
              <ClickableImage
                src={src}
                alt={alt ?? ""}
                imageClassName="h-auto w-full object-contain"
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
