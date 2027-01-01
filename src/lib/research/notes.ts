/**
 * Research notes: the long-form write-ups under /research/ (retrospectives, studies), as
 * opposed to news posts. The home page shows the newest one on a strip under the news strip,
 * so a new note is seen without opening /research. Add a note here when its page is live;
 * the newest by date comes first.
 */
export interface ResearchNote {
  /** Title as it appears on the note's page. */
  title: string;
  /** Site path of the note's page, with a trailing slash. */
  href: string;
  /** Publication date (UTC). */
  date: Date;
}

export const researchNotes: ResearchNote[] = [
  {
    title: "Each bottleneck was hiding the next. Building software with teams of AI agents: Retrospective 2",
    href: "/research/agent-org-retrospective-2/",
    date: new Date("2026-12-31"),
  },
  {
    title: "Building software with teams of AI agents at scale: Retrospective 1",
    href: "/research/agent-org-retrospective-1/",
    date: new Date("2026-12-14"),
  },
];

/** The notes newest first; notes of the same day keep a stable order by path. */
export function notesNewestFirst(notes: ResearchNote[] = researchNotes): ResearchNote[] {
  return [...notes].sort((a, b) => b.date.getTime() - a.date.getTime() || b.href.localeCompare(a.href));
}

/** The newest note, or undefined when there is none (the strip then renders nothing). */
export function latestNote(notes: ResearchNote[] = researchNotes): ResearchNote | undefined {
  return notesNewestFirst(notes)[0];
}
