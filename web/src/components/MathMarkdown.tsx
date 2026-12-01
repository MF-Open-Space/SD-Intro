import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeKatex from "rehype-katex";
import { markdownSchema } from "./markdownSchema";
import "katex/dist/katex.min.css";
export default function MathMarkdown({
  markdown,
  components,
}: {
  markdown: string;
  components: Components;
}) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, markdownSchema], rehypeKatex]}
      components={components}
    >
      {markdown}
    </Markdown>
  );
}
