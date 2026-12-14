import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-lg transition focus:outline-none disabled:opacity-50";
  const variants = {
    primary:
      "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-amber-500/20",
    secondary:
      "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700",
    ghost: "bg-transparent hover:bg-slate-800 text-slate-300",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
