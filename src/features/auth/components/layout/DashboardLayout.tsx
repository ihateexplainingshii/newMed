import * as React from "react";
import { Navbar } from "../Navbar";
import { Sidebar } from "./Sidebar";
import { PageWrapper } from "./PageWrapper";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <PageWrapper>{children}</PageWrapper>
      </div>
    </div>
  );
}