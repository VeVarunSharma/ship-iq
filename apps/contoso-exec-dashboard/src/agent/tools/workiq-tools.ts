/**
 * Work IQ Tools for ShipIQ Agent
 * Provides tool definitions for querying Microsoft 365 organizational context
 */

import { WorkIQClient } from "@/lib/workiq-client";
import type { ToolDefinition } from "./github-tools";

const client = new WorkIQClient();

export const queryBusinessContextTool: ToolDefinition = {
  name: "query_business_context",
  description:
    "Query Work IQ for full business context about a topic — returns emails, meetings, Teams messages, documents, and people related to the topic",
  parameters: {
    topic: {
      type: "string",
      description: "The topic to search for in organizational data",
      required: true,
    },
  },
  handler: async (params) => {
    return client.queryContext(params.topic as string);
  },
};

export const queryEmailsTool: ToolDefinition = {
  name: "query_emails",
  description: "Search for emails related to a topic via Work IQ",
  parameters: {
    topic: {
      type: "string",
      description: "The topic to search for in email",
      required: true,
    },
  },
  handler: async (params) => {
    return client.queryEmails(params.topic as string);
  },
};

export const queryMeetingsTool: ToolDefinition = {
  name: "query_meetings",
  description: "Search for meetings related to a topic via Work IQ",
  parameters: {
    topic: {
      type: "string",
      description: "The topic to search for in meetings",
      required: true,
    },
  },
  handler: async (params) => {
    return client.queryMeetings(params.topic as string);
  },
};

export const queryTeamsMessagesTool: ToolDefinition = {
  name: "query_teams_messages",
  description: "Search for Teams messages related to a topic via Work IQ",
  parameters: {
    topic: {
      type: "string",
      description: "The topic to search for in Teams",
      required: true,
    },
  },
  handler: async (params) => {
    return client.queryTeamsMessages(params.topic as string);
  },
};

export const findPeopleTool: ToolDefinition = {
  name: "find_people",
  description:
    "Find people who have been discussing a topic recently via Work IQ",
  parameters: {
    topic: {
      type: "string",
      description: "The topic to find related people for",
      required: true,
    },
  },
  handler: async (params) => {
    return client.findPeople(params.topic as string);
  },
};

export const checkAvailabilityTool: ToolDefinition = {
  name: "check_availability",
  description: "Check a person's calendar availability via Work IQ",
  parameters: {
    email: {
      type: "string",
      description: "The person's email address",
      required: true,
    },
  },
  handler: async (params) => {
    return client.checkAvailability(params.email as string);
  },
};

export const allWorkIQTools: ToolDefinition[] = [
  queryBusinessContextTool,
  queryEmailsTool,
  queryMeetingsTool,
  queryTeamsMessagesTool,
  findPeopleTool,
  checkAvailabilityTool,
];
