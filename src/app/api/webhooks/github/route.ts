/**
 * API Route: GitHub Webhook Receiver
 * POST /api/webhooks/github
 *
 * Receives webhook events from GitHub when agentic workflows
 * create comments or issues. Triggers dashboard data refresh.
 */

import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";

interface WebhookEvent {
  action: string;
  issue?: {
    number: number;
    title: string;
    body: string;
    labels: { name: string }[];
  };
  comment?: {
    body: string;
    user: { login: string };
  };
  pull_request?: {
    number: number;
    title: string;
  };
  repository: {
    full_name: string;
  };
}

function verifySignature(payload: string, signature: string | null): boolean {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret || !signature) return !secret; // Allow if no secret configured
  const hmac = createHmac("sha256", secret);
  const digest = `sha256=${hmac.update(payload).digest("hex")}`;
  return signature === digest;
}

function isShipIQComment(body: string): boolean {
  return (
    body.includes("ShipIQ") &&
    (body.includes("Business Context") ||
      body.includes("Sprint Intelligence") ||
      body.includes("Goal Mapping") ||
      body.includes("Stakeholder Input"))
  );
}

function isShipIQIssue(title: string): boolean {
  return title.includes("Sprint Report") && title.includes("📊");
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.text();
    const signature = request.headers.get("x-hub-signature-256");
    const event = request.headers.get("x-github-event");

    if (!verifySignature(payload, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const data: WebhookEvent = JSON.parse(payload);
    const repo = data.repository?.full_name;

    // Track ShipIQ-generated events for dashboard updates
    const shipiqEvents: { type: string; detail: string }[] = [];

    switch (event) {
      case "issue_comment": {
        if (data.comment && isShipIQComment(data.comment.body)) {
          shipiqEvents.push({
            type: "pr-enrichment",
            detail: `PR #${data.issue?.number} enriched in ${repo}`,
          });
          console.log(
            `[ShipIQ Webhook] PR enrichment detected on ${repo}#${data.issue?.number}`,
          );
        }
        break;
      }

      case "issues": {
        if (
          data.action === "opened" &&
          data.issue &&
          isShipIQIssue(data.issue.title)
        ) {
          shipiqEvents.push({
            type: "sprint-report",
            detail: `Sprint report created: ${data.issue.title}`,
          });
          console.log(
            `[ShipIQ Webhook] Sprint report created in ${repo}: ${data.issue.title}`,
          );
        }
        break;
      }

      default:
        console.log(`[ShipIQ Webhook] Ignoring event: ${event}/${data.action}`);
    }

    return NextResponse.json({
      received: true,
      shipiqEvents,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[ShipIQ Webhook] Error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
