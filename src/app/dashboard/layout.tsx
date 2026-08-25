"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/layout/AdminSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
    } else {
      setTimeout(() => setIsAuthenticated(true), 0);
    }
  }, [router]);

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">Verifying access...</div>;
  }

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-8 text-black overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
