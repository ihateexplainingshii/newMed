import * as React from "react";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <main className={`flex-1 p-6 overflow-y-auto ${className}`}>
      {children}
    </main>
  );
}