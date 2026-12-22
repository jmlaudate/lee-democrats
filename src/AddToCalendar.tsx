import {DropdownMenu} from '@astryxdesign/core/DropdownMenu';
import {CalendarDaysIcon} from '@heroicons/react/24/outline';
import {calendarFile, googleCalendarUrl} from './calendar';
import type {PartyEvent} from './data/events';

/** Button that offers the event to Google Calendar, or to Apple Calendar and Outlook as a file. */
export function AddToCalendar({event}: {event: PartyEvent}) {
  return (
    <DropdownMenu
      button={{
        label: 'Add to calendar',
        'aria-label': `Add to calendar: ${event.title}`,
        variant: 'secondary',
        icon: <CalendarDaysIcon />,
        style: {alignSelf: 'start', marginBlockStart: 'var(--spacing-2)'},
      }}
      presentation="adaptive"
      items={[
        {
          label: 'Apple Calendar or Outlook',
          description: 'Best for iPhone, iPad and Mac',
          href: `./${calendarFile(event)}`,
        },
        {
          label: 'Google Calendar',
          description: 'Best for Android and Gmail',
          href: googleCalendarUrl(event),
          target: '_blank',
        },
      ]}
    />
  );
}
