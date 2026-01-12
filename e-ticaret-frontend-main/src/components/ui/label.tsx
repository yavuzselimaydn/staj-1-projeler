import * as React from "react";

import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(({ className, children, required, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "inline-flex items-center gap-1 text-sm font-semibold leading-none text-foreground",
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
      className
    )}
    {...props}
  >
    {children}
    {required ? <span className="text-destructive" aria-hidden="true">*</span> : null}
  </label>
));
Label.displayName = "Label";

export { Label };
