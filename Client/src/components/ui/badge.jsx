import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const badgeVariants = cva("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
            outline: "text-foreground",
            // Status variants
            submitted: "border-transparent bg-status-submitted/10 text-status-submitted",
            review: "border-transparent bg-status-review/10 text-status-review",
            approved: "border-transparent bg-status-approved/10 text-status-approved",
            rejected: "border-transparent bg-status-rejected/10 text-status-rejected",
            funded: "border-transparent bg-status-funded text-primary-foreground",
            // Scholarship variants
            gold: "border-transparent bg-scholarship-gold/10 text-scholarship-gold",
            success: "border-transparent bg-scholarship-success/10 text-scholarship-success",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});
function Badge({ className, variant, ...props }) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props}/>;
}
export { Badge, badgeVariants };
