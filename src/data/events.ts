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
  place: 'Polling place TBD',
};

export const events: PartyEvent[] = [
  {date: '2027-01-21', title: 'Executive Committee Meeting', time: '6:30 PM', place: 'Party headquarters, 140 N. Steele St.'},
  {date: '2027-01-23', title: 'New volunteer coffee', time: '10:00 AM', place: 'Party headquarters, 140 N. Steele St.', isSample: true},
  {date: '2027-01-28', title: 'Monthly Party Meeting', time: '6:30 PM', place: 'Location TBD'},
  nextElection,
];
