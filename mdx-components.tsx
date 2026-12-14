import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 className="mb-6 text-3xl font-bold" {...props} />,
    h2: (props) => <h2 className="mb-4 mt-8 text-2xl font-semibold" {...props} />,
    p: (props) => <p className="mb-4 leading-relaxed text-muted-foreground" {...props} />,
    ...components,
  };
}
