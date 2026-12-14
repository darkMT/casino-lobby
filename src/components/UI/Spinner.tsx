import React from "react";

export const Spinner: React.FC = () => (
  <div
    className="flex justify-center items-center py-12"
    role="status"
    aria-label="Loading"
  >
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-emerald-400" />
  </div>
);
