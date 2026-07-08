import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "@/components/icons";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-700 text-white shadow-sm shadow-primary-900/10 hover:bg-primary-800 hover:shadow-md active:bg-primary-900",
        accent:
          "bg-accent-500 text-white shadow-sm shadow-accent-700/20 hover:bg-accent-600 hover:shadow-md active:bg-accent-700",
        outline:
          "border border-border bg-transparent text-ink hover:bg-surface-alt hover:border-primary-300",
        ghost: "bg-transparent text-ink-soft hover:bg-surface-alt hover:text-ink",
        subtle: "bg-primary-50 text-primary-800 hover:bg-primary-100",
        link: "text-primary-700 underline-offset-4 hover:underline p-0 h-auto rounded-none",
        danger: "bg-danger text-white hover:bg-red-700",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="size-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
