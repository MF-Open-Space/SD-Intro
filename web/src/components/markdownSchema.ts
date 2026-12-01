import { defaultSchema } from "rehype-sanitize";
export const markdownSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), "details", "summary"],
  attributes: {
    ...defaultSchema.attributes,
    "*": (defaultSchema.attributes?.["*"] || []).filter(
      (attribute) => attribute !== "open",
    ),
    details: [],
    summary: [],
    code: [["className", /^language-./, "math-inline", "math-display"]] as [
      string,
      ...(string | RegExp)[],
    ][],
  },
};
