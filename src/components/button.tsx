import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-wide motion-safe:transition motion-safe:duration-200 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "bg-violet text-paper hover:bg-ink",
        ghost: "border border-line bg-paper text-ink hover:border-violet",
        ink: "bg-ink text-paper hover:bg-violet",
        light: "bg-paper text-ink hover:bg-lilac",
      },
      size: {
        md: "min-h-11",
        sm: "min-h-10 px-4",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & { asChild?: boolean };

export function Button({
  asChild,
  className,
  variant,
  size,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonStyles({ variant, size }), className)}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  );
}
