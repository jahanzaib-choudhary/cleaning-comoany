import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-colors transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent disabled:opacity-60 disabled:cursor-not-allowed ring-offset-slate-950 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-sky-500 via-accent to-fuchsia-500 text-white shadow-lg hover:shadow-xl hover:from-sky-400 hover:via-accent hover:to-fuchsia-400",
        outline:
          "border border-slate-600 bg-slate-900/60 text-slate-50 hover:bg-slate-800/80 hover:border-slate-400",
        ghost: "text-slate-50 hover:bg-slate-800/70",
        subtle: "bg-accent/15 text-accent hover:bg-accent/25"
      },
      size: {
        sm: "px-4 py-1.5 text-xs",
        md: "px-5 py-2",
        lg: "px-6 py-2.5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const classes = buttonVariants({ variant, size });
    return <Comp className={`${classes} ${className ?? ""}`} ref={ref} {...props} />;
  }
);

Button.displayName = "Button";

