import { cn } from "@/lib/utils";
import { PropsWithChildren } from "react";

export type PageLayoutProps = PropsWithChildren<{
  className?: string;
}>;

export function Integlayout(props: PageLayoutProps) {
  return (
    <section
      className={cn(
        "w-full py-10 px-3 md:bg-muted/50 md:border relative mx-auto   max-w-[480px] rounded-[16px] md:px-5",
        props.className
      )}>
      {props.children}
    </section>
  );
}
