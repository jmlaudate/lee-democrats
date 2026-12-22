export type PartyEvent = {
  /** Local date, YYYY-MM-DD */
  date: string;
  title: string;
  time: string;
  place: string;
  /** Local start and end for calendar entries, 24-hour HH:MM. */
  start: string;
  end: string;
  /** Full street address for calendar entries. Leave out until the place is known. */
  address?: string;
};

/** Shown in the voting section and in the event list. Update it after each election. */
export const nextElection: PartyEvent = {
  date: '2027-09-14',
  title: 'Sanford City Council Primaries (if needed)',
  time: 'polls open 6:30 AM to 7:30 PM',
  place: 'Polling place TBD',
  start: '06:30',
  end: '19:30',
};

export const events: PartyEvent[] = [
  {
    date: '2027-01-21',
    title: 'Executive Committee Meeting',
    time: '6:30 PM',
    place: 'Party headquarters, 140 N. Steele St.',
    start: '18:30',
    end: '19:30',
    address: '140 N. Steele St., Suite 8, Sanford, NC 27330',
  },
  {
    date: '2027-01-28',
    title: 'Monthly Party Meeting',
    time: '6:30 PM',
    place: 'Location TBD',
    start: '18:30',
    end: '19:30',
  },
  nextElection,
];
