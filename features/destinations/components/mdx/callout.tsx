import type { MdxChildrenProps } from "../../types";

export function Callout({ children }: MdxChildrenProps) {
  return <aside className="my-6 rounded-card border border-primary/20 bg-surface-soft p-5 text-body">{children}</aside>;
}
