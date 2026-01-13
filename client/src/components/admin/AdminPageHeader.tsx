"use client"

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

interface AdminPageHeaderProps {
  title: string;
  subtitle?: string;
  backTo?: string;
  actions?: React.ReactNode;
}

export function AdminPageHeader({ title, subtitle, backTo = "/admin-dashboard", actions }: AdminPageHeaderProps) {
  const [, setLocation] = useLocation();

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div className="flex items-center gap-4">
        <Button
          onClick={() => setLocation(backTo)}
          variant="outline"
          size="icon"
          className="rounded-xl border-gray-200 hover:bg-gray-100"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          {subtitle && <p className="text-gray-500 font-medium">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex gap-3">{actions}</div>}
    </div>
  );
}
