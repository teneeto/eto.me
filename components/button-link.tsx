import type { ComponentProps } from "react";

const styles = {
  solid: "bg-aubergine text-paper hover:bg-plum",
  outline: "border-2 border-aubergine hover:bg-aubergine hover:text-paper",
};

type Props = ComponentProps<"a"> & { variant?: keyof typeof styles };

export function ButtonLink({ variant = "solid", className = "", ...props }: Props) {
  return (
    <a
      className={`inline-flex min-h-13 items-center justify-center px-6 font-semibold transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
