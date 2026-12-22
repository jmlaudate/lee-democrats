import {VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';

/** Formats a YYYY-MM-DD date as a local date. */
export const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T12:00`).toLocaleDateString('en-US', options);

/** A blue calendar tile showing the month and day. */
export function DateTile({date}: {date: string}) {
  return (
    <VStack
      hAlign="center"
      style={{
        width: '5.5rem',
        flex: 'none',
        paddingBlock: 'var(--spacing-3)',
        borderRadius: 'var(--radius-element)',
        background: 'var(--color-accent)',
        color: 'var(--color-on-accent)',
      }}>
      <Text color="inherit" weight="semibold">{formatDate(date, {month: 'short'})}</Text>
      <Heading level={2} accessibilityLevel={3} color="inherit">
        {formatDate(date, {day: 'numeric'})}
      </Heading>
    </VStack>
  );
}
