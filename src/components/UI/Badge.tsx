import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center px-1.5 py-0.3 rounded text-[11px] font-medium border ${className}`}
  >
    {children}
  </span>
);
