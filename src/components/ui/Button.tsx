import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-300 active:scale-95";

  const variantStyles = {
    primary:
      "bg-cta text-white hover:brightness-110 hover:shadow-lg shadow-cta/25",
    secondary:
      "bg-accent text-white hover:brightness-110 hover:shadow-lg shadow-accent/25",
    outline:
      "border-2 border-accent text-accent hover:bg-accent hover:text-white",
  };

  const sizeStyles = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-8 py-3.5 text-base",
    lg: "px-10 py-4 text-lg",
  };

  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...externalProps}
    >
      {children}
    </a>
  );
}
