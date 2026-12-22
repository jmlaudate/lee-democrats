export type PartyEvent = {
  /** Local date, YYYY-MM-DD */
  date: string;
  title: string;
  time: string;
  place: string;
};

/** Placeholder events for the design preview. Replace them before launch and set isSample to false. */
export const isSample = true;

export const events: PartyEvent[] = [
  {date: '2027-01-14', title: 'Monthly party meeting', time: '6:30 PM', place: 'Lee County Library, Sanford'},
  {date: '2027-01-23', title: 'New volunteer coffee', time: '10:00 AM', place: 'Party headquarters, 140 N. Steele St.'},
  {date: '2027-02-11', title: 'Monthly party meeting', time: '6:30 PM', place: 'Lee County Library, Sanford'},
];
