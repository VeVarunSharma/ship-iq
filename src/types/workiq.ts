/**
 * Work IQ MCP response types for ShipIQ
 */

export interface WorkIQEmail {
  id: string;
  subject: string;
  snippet: string;
  from: WorkIQPerson;
  to: WorkIQPerson[];
  receivedAt: string;
  relevanceScore: number;
}

export interface WorkIQMeeting {
  id: string;
  subject: string;
  organizer: WorkIQPerson;
  attendees: WorkIQPerson[];
  startTime: string;
  endTime: string;
  summary?: string;
  relevanceScore: number;
}

export interface WorkIQTeamsMessage {
  id: string;
  content: string;
  from: WorkIQPerson;
  channelName?: string;
  teamName?: string;
  sentAt: string;
  relevanceScore: number;
}

export interface WorkIQDocument {
  id: string;
  title: string;
  snippet: string;
  url: string;
  lastModifiedBy: WorkIQPerson;
  lastModifiedAt: string;
  relevanceScore: number;
}

export interface WorkIQPerson {
  id: string;
  displayName: string;
  email: string;
  jobTitle?: string;
  department?: string;
  recentActivity?: string[];
}

export interface WorkIQAvailability {
  person: WorkIQPerson;
  status: "available" | "busy" | "away" | "doNotDisturb" | "offline";
  nextAvailableSlot?: string;
}

export interface WorkIQQueryResult {
  emails: WorkIQEmail[];
  meetings: WorkIQMeeting[];
  teamsMessages: WorkIQTeamsMessage[];
  documents: WorkIQDocument[];
  people: WorkIQPerson[];
}

export interface WorkIQContext {
  relatedEmails: WorkIQEmail[];
  relatedMeetings: WorkIQMeeting[];
  relatedMessages: WorkIQTeamsMessage[];
  relatedDocuments: WorkIQDocument[];
  involvedPeople: WorkIQPerson[];
  summary: string;
}
