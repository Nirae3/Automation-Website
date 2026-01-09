import React from "react";
import { cn } from "@/utils"; // This links to the file you created in Step 1

const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
  // Base styles for the button
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50";
  
  // specific variants (colors)
  const variants = {
    default: "bg-black text-white hover:bg-gray-800",
    outline: "border border-gray-200 bg-white hover:bg-gray-100 text-black",
    ghost: "hover:bg-gray-100 text-black",
  };

  // sizes
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
});

Button.displayName = "Button";
export { Button };