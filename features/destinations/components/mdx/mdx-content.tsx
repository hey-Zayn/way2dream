import { Fragment, type ReactNode } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Callout } from "./callout";
import { Note } from "./note";
import { Requirements } from "./requirements";
import { Steps } from "./steps";
import { VisaCta } from "./visa-cta";
import type { MdxContentProps, MdxModule } from "../../types";

const components = { Callout, Note, Requirements, Steps, VisaCta };

export function MdxContent({ code }: MdxContentProps) {
  if (!code) return null;
  const compiled = new Function(code)({ Fragment, jsx, jsxs }) as MdxModule;
  const Content = compiled.default;
  return (
    <div className="prose prose-slate max-w-none text-body [&_h2]:font-heading [&_h2]:text-h2 [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-heading [&_h3]:font-heading [&_h3]:text-h3 [&_h3]:font-semibold [&_h3]:text-heading [&_a]:font-semibold [&_a]:text-primary [&_p]:leading-relaxed">
      {Content({ components }) as ReactNode}
    </div>
  );
}
