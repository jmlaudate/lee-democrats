import type {PartyEvent} from './data/events';

const TIME_ZONE = 'America/New_York';
const SITE = 'https://leedemocrats.net';

const stamp = (date: string, time: string) =>
  `${date.replaceAll('-', '')}T${time.replace(':', '')}00`;

const details = (event: PartyEvent) =>
  `${event.address ? '' : `${event.place}. `}Lee County Democratic Party. Check ${SITE} for updates.`;

/** Path of the event's calendar file, relative to the site root. */
export const calendarFile = (event: PartyEvent) =>
  `calendar/${event.date}-${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.ics`;

/** Link that opens Google Calendar with the event filled in. */
export function googleCalendarUrl(event: PartyEvent) {
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${stamp(event.date, event.start)}/${stamp(event.date, event.end)}`,
    ctz: TIME_ZONE,
    details: details(event),
  });
  if (event.address) query.set('location', event.address);
  return `https://calendar.google.com/calendar/render?${query}`;
}

const escapeText = (text: string) => text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

/** Calendar files allow at most 75 bytes on a line; longer lines continue after a space. */
const fold = (line: string) => line.replace(/(.{70})(?=.)/g, '$1\r\n ');

/** iCalendar text for Apple Calendar, Outlook and other calendar apps. */
export function calendarText(event: PartyEvent) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Lee County Democratic Party//Events//EN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${TIME_ZONE}`,
    'BEGIN:DAYLIGHT',
    'DTSTART:20070311T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
    'TZOFFSETFROM:-0500',
    'TZOFFSETTO:-0400',
    'TZNAME:EDT',
    'END:DAYLIGHT',
    'BEGIN:STANDARD',
    'DTSTART:20071104T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
    'TZOFFSETFROM:-0400',
    'TZOFFSETTO:-0500',
    'TZNAME:EST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${calendarFile(event).slice('calendar/'.length, -'.ics'.length)}@leedemocrats.net`,
    `DTSTAMP:${stamp(new Date().toISOString().slice(0, 10), '00:00')}Z`,
    `DTSTART;TZID=${TIME_ZONE}:${stamp(event.date, event.start)}`,
    `DTEND;TZID=${TIME_ZONE}:${stamp(event.date, event.end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    ...(event.address ? [`LOCATION:${escapeText(event.address)}`] : []),
    `DESCRIPTION:${escapeText(details(event))}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].map(fold).join('\r\n');
}
