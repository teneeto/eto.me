import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { variant?: "solid" | "outline" };

export function ButtonLink({ variant = "solid", className = "", ...props }: Props) {
  return <a className={`button ${variant === "solid" ? "button-solid" : ""} ${className}`} {...props} />;
}
