import type { MdxChildrenProps } from "../../types";

export function Note({ children }: MdxChildrenProps) {
  return <p className="my-4 rounded-pill bg-surface-soft px-4 py-3 text-sm text-body">{children}</p>;
}
