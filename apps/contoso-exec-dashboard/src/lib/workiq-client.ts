/**
 * Work IQ MCP Client wrapper for ShipIQ
 * Communicates with Microsoft Work IQ via Model Context Protocol
 * Includes mock mode for development/demo when Work IQ is unavailable
 */

import type {
  WorkIQQueryResult,
  WorkIQContext,
  WorkIQEmail,
  WorkIQMeeting,
  WorkIQTeamsMessage,
  WorkIQDocument,
  WorkIQPerson,
  WorkIQAvailability,
} from "@/types/workiq";

export class WorkIQClient {
  private useMock: boolean;

  constructor() {
    // Use mock mode if Work IQ is not configured
    this.useMock =
      !process.env.WORKIQ_ENABLED || process.env.WORKIQ_ENABLED !== "true";

    if (this.useMock) {
      console.log(
        "[ShipIQ] Work IQ running in mock mode. Set WORKIQ_ENABLED=true to use live data.",
      );
    }
  }

  async queryContext(topic: string): Promise<WorkIQContext> {
    if (this.useMock) {
      return this.getMockContext(topic);
    }

    try {
      const result = await this.executeQuery(topic);
      return {
        relatedEmails: result.emails,
        relatedMeetings: result.meetings,
        relatedMessages: result.teamsMessages,
        relatedDocuments: result.documents,
        involvedPeople: result.people,
        summary: this.summarizeResults(result, topic),
      };
    } catch (error) {
      console.error(
        "[ShipIQ] Work IQ query failed, falling back to mock:",
        error,
      );
      return this.getMockContext(topic);
    }
  }

  async queryEmails(topic: string): Promise<WorkIQEmail[]> {
    if (this.useMock) return this.getMockEmails(topic);

    const result = await this.executeQuery(`emails about ${topic}`);
    return result.emails;
  }

  async queryMeetings(topic: string): Promise<WorkIQMeeting[]> {
    if (this.useMock) return this.getMockMeetings(topic);

    const result = await this.executeQuery(`meetings about ${topic}`);
    return result.meetings;
  }

  async queryTeamsMessages(topic: string): Promise<WorkIQTeamsMessage[]> {
    if (this.useMock) return this.getMockTeamsMessages(topic);

    const result = await this.executeQuery(`Teams messages about ${topic}`);
    return result.teamsMessages;
  }

  async findPeople(topic: string): Promise<WorkIQPerson[]> {
    if (this.useMock) return this.getMockPeople(topic);

    const result = await this.executeQuery(`who has been discussing ${topic}`);
    return result.people;
  }

  async checkAvailability(personEmail: string): Promise<WorkIQAvailability> {
    if (this.useMock) return this.getMockAvailability(personEmail);

    // In real implementation, this would query Work IQ's calendar/presence API
    const result = await this.executeQuery(`availability of ${personEmail}`);
    return {
      person: result.people[0] || {
        id: "",
        displayName: personEmail,
        email: personEmail,
      },
      status: "available",
    };
  }

  // --- MCP Communication Layer ---

  private async executeQuery(query: string): Promise<WorkIQQueryResult> {
    // This would use the MCP SDK to communicate with Work IQ
    // For now, using mock data that demonstrates the data shape
    console.log(`[ShipIQ] Querying Work IQ: "${query}"`);

    // TODO: Replace with actual MCP client call
    // const mcpClient = new MCPClient('workiq');
    // const result = await mcpClient.callTool('search', { query });

    return this.getMockQueryResult(query);
  }

  private summarizeResults(result: WorkIQQueryResult, topic: string): string {
    const parts: string[] = [];

    if (result.emails.length > 0) {
      parts.push(
        `Found ${result.emails.length} related email(s) about "${topic}"`,
      );
    }
    if (result.meetings.length > 0) {
      parts.push(
        `${result.meetings.length} recent meeting(s) discussed this topic`,
      );
    }
    if (result.teamsMessages.length > 0) {
      parts.push(
        `${result.teamsMessages.length} Teams message(s) reference this work`,
      );
    }
    if (result.people.length > 0) {
      parts.push(
        `Key stakeholders: ${result.people.map((p) => p.displayName).join(", ")}`,
      );
    }

    return (
      parts.join(". ") || `No organizational context found for "${topic}".`
    );
  }

  // --- Mock Data for Development / Demo ---

  private getMockContext(topic: string): WorkIQContext {
    return {
      relatedEmails: this.getMockEmails(topic),
      relatedMeetings: this.getMockMeetings(topic),
      relatedMessages: this.getMockTeamsMessages(topic),
      relatedDocuments: this.getMockDocuments(topic),
      involvedPeople: this.getMockPeople(topic),
      summary: `Business context for "${topic}": This work aligns with Q1 revenue targets. VP of Product Sarah Chen discussed this in last week's leadership sync. Customer Success team has received 3 enterprise requests related to this area.`,
    };
  }

  private getMockEmails(topic: string): WorkIQEmail[] {
    return [
      {
        id: "email-1",
        subject: `Re: ${topic} — Priority Update`,
        snippet: `Following up on our discussion about ${topic}. The customer advisory board highlighted this as a top-3 priority for enterprise accounts...`,
        from: {
          id: "p1",
          displayName: "Sarah Chen",
          email: "sarah.chen@contoso.com",
          jobTitle: "VP Product",
          department: "Product",
        },
        to: [
          {
            id: "p2",
            displayName: "Alex Rivera",
            email: "alex.rivera@contoso.com",
            jobTitle: "Engineering Director",
            department: "Engineering",
          },
        ],
        receivedAt: new Date(
          Date.now() - 2 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        relevanceScore: 0.92,
      },
      {
        id: "email-2",
        subject: `${topic} — Customer Escalation`,
        snippet: `Acme Corp has escalated their request for ${topic} improvements. Their renewal is coming up in Q2...`,
        from: {
          id: "p3",
          displayName: "Jordan Lee",
          email: "jordan.lee@contoso.com",
          jobTitle: "Customer Success Manager",
          department: "Customer Success",
        },
        to: [
          {
            id: "p2",
            displayName: "Alex Rivera",
            email: "alex.rivera@contoso.com",
            jobTitle: "Engineering Director",
            department: "Engineering",
          },
        ],
        receivedAt: new Date(
          Date.now() - 5 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        relevanceScore: 0.85,
      },
    ];
  }

  private getMockMeetings(topic: string): WorkIQMeeting[] {
    return [
      {
        id: "meeting-1",
        subject: `Leadership Sync: ${topic} Roadmap Review`,
        organizer: {
          id: "p1",
          displayName: "Sarah Chen",
          email: "sarah.chen@contoso.com",
          jobTitle: "VP Product",
          department: "Product",
        },
        attendees: [
          {
            id: "p2",
            displayName: "Alex Rivera",
            email: "alex.rivera@contoso.com",
            jobTitle: "Engineering Director",
            department: "Engineering",
          },
          {
            id: "p4",
            displayName: "Priya Patel",
            email: "priya.patel@contoso.com",
            jobTitle: "CTO",
            department: "Executive",
          },
        ],
        startTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(
          Date.now() - 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000,
        ).toISOString(),
        summary: `Discussed ${topic} timeline. Agreed to prioritize for Q1 delivery. CTO wants weekly progress updates.`,
        relevanceScore: 0.95,
      },
    ];
  }

  private getMockTeamsMessages(topic: string): WorkIQTeamsMessage[] {
    return [
      {
        id: "msg-1",
        content: `Hey team, just got off a call with Acme Corp. They're very keen on the ${topic} improvements we discussed. Can we get an ETA?`,
        from: {
          id: "p3",
          displayName: "Jordan Lee",
          email: "jordan.lee@contoso.com",
          jobTitle: "Customer Success Manager",
          department: "Customer Success",
        },
        channelName: "product-engineering",
        teamName: "Product & Engineering",
        sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        relevanceScore: 0.88,
      },
    ];
  }

  private getMockDocuments(topic: string): WorkIQDocument[] {
    return [
      {
        id: "doc-1",
        title: `${topic} — Product Requirements Document`,
        snippet: `This PRD outlines the requirements for ${topic} improvements targeting enterprise customers...`,
        url: "https://contoso.sharepoint.com/docs/prd-topic",
        lastModifiedBy: {
          id: "p1",
          displayName: "Sarah Chen",
          email: "sarah.chen@contoso.com",
          jobTitle: "VP Product",
          department: "Product",
        },
        lastModifiedAt: new Date(
          Date.now() - 7 * 24 * 60 * 60 * 1000,
        ).toISOString(),
        relevanceScore: 0.9,
      },
    ];
  }

  private getMockPeople(topic: string): WorkIQPerson[] {
    void topic; // used implicitly in context
    return [
      {
        id: "p1",
        displayName: "Sarah Chen",
        email: "sarah.chen@contoso.com",
        jobTitle: "VP Product",
        department: "Product",
        recentActivity: [
          "Sent email about product roadmap",
          "Organized leadership sync meeting",
        ],
      },
      {
        id: "p3",
        displayName: "Jordan Lee",
        email: "jordan.lee@contoso.com",
        jobTitle: "Customer Success Manager",
        department: "Customer Success",
        recentActivity: [
          "Escalated customer request",
          "Posted in Teams about delivery timeline",
        ],
      },
      {
        id: "p4",
        displayName: "Priya Patel",
        email: "priya.patel@contoso.com",
        jobTitle: "CTO",
        department: "Executive",
        recentActivity: ["Attended roadmap review", "Requested weekly updates"],
      },
    ];
  }

  private getMockAvailability(personEmail: string): WorkIQAvailability {
    return {
      person: {
        id: "p-mock",
        displayName: personEmail.split("@")[0],
        email: personEmail,
      },
      status: "available",
      nextAvailableSlot: new Date(
        Date.now() + 2 * 60 * 60 * 1000,
      ).toISOString(),
    };
  }

  private getMockQueryResult(query: string): WorkIQQueryResult {
    return {
      emails: this.getMockEmails(query),
      meetings: this.getMockMeetings(query),
      teamsMessages: this.getMockTeamsMessages(query),
      documents: this.getMockDocuments(query),
      people: this.getMockPeople(query),
    };
  }
}
