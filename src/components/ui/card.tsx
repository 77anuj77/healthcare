import clsx from "clsx";
import type { HTMLAttributes, PropsWithChildren } from "react";

type CardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function Card({ children, className, ...props }: CardProps) {
  return (
    <section
      className={clsx(
        "rounded-2xl border border-sky-100 bg-surface p-4 shadow-sm sm:p-6",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
