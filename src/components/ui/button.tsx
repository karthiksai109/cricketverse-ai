import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white hover:bg-primary/90 glow-primary",
        secondary:
          "bg-secondary/20 text-secondary border border-secondary/30 hover:bg-secondary/30",
        accent:
          "bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30",
        gold:
          "bg-accent-gold/20 text-accent-gold border border-accent-gold/30 hover:bg-accent-gold/30",
        ghost:
          "hover:bg-white/5 text-foreground",
        outline:
          "border border-border hover:border-border-bright hover:bg-surface-hover text-foreground",
        destructive:
          "bg-danger/20 text-danger border border-danger/30 hover:bg-danger/30",
        glass:
          "glass hover:bg-white/[0.06] text-foreground",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
