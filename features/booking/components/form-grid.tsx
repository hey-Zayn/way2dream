import type { ReactNode } from "react";

const Full = ({ children }: { children: ReactNode }) => <div className="sm:col-span-2">{children}</div>;

export const FormGrid = Object.assign(
  function FormGrid({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <div className={`grid items-start gap-x-6 gap-y-6 sm:grid-cols-2 ${className}`}>{children}</div>;
  },
  { Full },
);
