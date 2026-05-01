"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { LeadList } from "@/components/leads/LeadList";

export default function LeadsPage() {
  return (
    <DashboardLayout>
      <Header title="Lead Management" />
      <LeadList />
    </DashboardLayout>
  );
}
