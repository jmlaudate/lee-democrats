export type PartyEvent = {
  /** Local date, YYYY-MM-DD */
  date: string;
  title: string;
  time: string;
  place: string;
  /** Placeholder for the design preview. Remove every sample before launch. */
  isSample?: boolean;
};

/** Shown in the voting section and in the event list. Update it after each election. */
export const nextElection: PartyEvent = {
  date: '2027-09-14',
  title: 'Sanford City Council Primaries (if needed)',
  time: 'polls open 6:30 AM to 7:30 PM',
  place: 'Your polling place',
};

export const events: PartyEvent[] = [
  {date: '2027-01-14', title: 'Monthly party meeting', time: '6:30 PM', place: 'Lee County Library, Sanford', isSample: true},
  {date: '2027-01-23', title: 'New volunteer coffee', time: '10:00 AM', place: 'Party headquarters, 140 N. Steele St.', isSample: true},
  {date: '2027-02-11', title: 'Monthly party meeting', time: '6:30 PM', place: 'Lee County Library, Sanford', isSample: true},
  nextElection,
];
