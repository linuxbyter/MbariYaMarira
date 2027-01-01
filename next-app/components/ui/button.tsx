import { type ReactButtonHTMLAttributes } from "react"

export interface ButtonProps extends ReactButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function Button({ className, variant = "default", size = "default", asChild = false, ...props }: ButtonProps & { className?: string }) {
  // When asChild is true, the child element's className prop overrides
  if (asChild) {
    const Component = props.asChild === true ? props.children : null
    return <button className={className} {...props} />
  }

  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"

  const variantClasses: Record<string, string> = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "underline-offset-4 hover:underline text-primary",
  }

  const sizeClasses: Record<string, string> = {
    sm: "h-8 py-1 px-2",
    lg: "h-10 py-2 px-8",
    icon: "h-10 w-10",
  }

  const classes = [
    baseClasses,
    variantClasses[variant] || variantClasses.default,
    sizeClasses[size] || sizeClasses.default,
    className || "",
  ].filter(Boolean).join(" ")

  return <button className={classes} {...props} />
}

Button.displayName = "Button"