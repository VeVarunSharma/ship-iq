"use client";

import { StakeholderGraph } from "@/components/dashboard/stakeholder-graph";
import type { StakeholderMapData } from "@/types/dashboard";

// Demo data — in production, fetched from /api/stakeholders
const demoStakeholderData: StakeholderMapData = {
  nodes: [
    {
      id: "eng-1",
      name: "Alex Rivera",
      role: "engineering",
      department: "Platform",
      engagementScore: 92,
      recentTopics: ["Payment processing", "API reliability", "Performance"],
    },
    {
      id: "eng-2",
      name: "Maya Johnson",
      role: "engineering",
      department: "Frontend",
      engagementScore: 85,
      recentTopics: ["Checkout flow", "Accessibility", "Multi-tenant auth"],
    },
    {
      id: "eng-3",
      name: "Chris Martinez",
      role: "engineering",
      department: "SRE",
      engagementScore: 78,
      recentTopics: ["Uptime monitoring", "Incident response", "OpenTelemetry"],
    },
    {
      id: "biz-1",
      name: "Sarah Chen",
      role: "product",
      department: "Product",
      engagementScore: 88,
      recentTopics: [
        "Churn reduction",
        "Feature prioritization",
        "Roadmap review",
      ],
    },
    {
      id: "biz-2",
      name: "Jordan Lee",
      role: "business",
      department: "Customer Success",
      engagementScore: 75,
      recentTopics: [
        "Enterprise onboarding",
        "Acme Corp escalation",
        "Client feedback",
      ],
    },
    {
      id: "lead-1",
      name: "Priya Patel",
      role: "leadership",
      department: "Executive",
      engagementScore: 65,
      recentTopics: ["Q1 OKRs", "Platform strategy", "Uptime goals"],
    },
  ],
  edges: [
    {
      source: "eng-1",
      target: "biz-1",
      strength: 0.9,
      context: "Regular sync on payment processing and churn reduction goals",
    },
    {
      source: "eng-2",
      target: "biz-1",
      strength: 0.7,
      context:
        "Checkout flow features and multi-tenant architecture discussions",
    },
    {
      source: "eng-1",
      target: "lead-1",
      strength: 0.6,
      context: "Weekly CTO engineering updates",
    },
    {
      source: "biz-2",
      target: "eng-2",
      strength: 0.8,
      context: "Customer feedback loop for frontend improvements",
    },
    {
      source: "eng-3",
      target: "lead-1",
      strength: 0.5,
      context: "Incident briefings and uptime reporting",
    },
    {
      source: "biz-1",
      target: "lead-1",
      strength: 0.85,
      context: "OKR planning, review, and feature prioritization",
    },
    {
      source: "eng-1",
      target: "biz-2",
      strength: 0.65,
      context: "Customer escalation handling for payment issues",
    },
    {
      source: "eng-3",
      target: "eng-1",
      strength: 0.7,
      context: "Platform reliability collaboration",
    },
  ],
  gaps: [
    {
      area: "Security Engineering",
      description:
        "No business stakeholder actively engaged with the security team. Security patches and compliance work lack business visibility.",
    },
    {
      area: "Data Platform",
      description:
        "Limited cross-functional visibility into data engineering work. Business stakeholders may not be aware of data pipeline improvements.",
    },
    {
      area: "Developer Experience",
      description:
        "Internal tooling improvements have minimal business stakeholder engagement. Developer velocity goals may lack executive sponsorship.",
    },
  ],
};

export default function StakeholdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stakeholder Map</h1>
        <p className="text-muted-foreground mt-1">
          Engineering ↔ Business stakeholder relationships powered by Work IQ
          activity signals.
        </p>
      </div>

      <StakeholderGraph data={demoStakeholderData} />
    </div>
  );
}
