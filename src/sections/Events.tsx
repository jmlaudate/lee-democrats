import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';
import {events} from '../data/events';
import {DateTile, formatDate} from '../DateTile';

export function Events() {
  const now = new Date();
  const upcoming = events.filter(event => new Date(`${event.date}T23:59`) >= now);
  return (
    <Band id="events">
      <Grid columns={{minWidth: 320, max: 2}} gap={8}>
        <VStack gap={4}>
          <Heading level={2}>Come meet us</Heading>
          <Text as="p" color="secondary" style={{maxWidth: '26rem'}}>
            Party meetings and get-togethers are the easiest way to get involved. Come say hello and
            find out what we’re working on.
          </Text>
          {upcoming.some(event => event.isSample) && (
            <Text as="p" type="supporting" color="secondary">
              Events marked “Sample” are placeholders, to be replaced with yours.
            </Text>
          )}
        </VStack>
        <VStack gap={5}>
          {upcoming.length === 0 && (
            <Text as="p">
              Nothing is scheduled right now. <Link href="#join">Join the mailing list</Link> and
              we’ll tell you when something is.
            </Text>
          )}
          {upcoming.map((event, index) => (
            <VStack gap={5} key={event.date}>
              {index > 0 && <Divider />}
              <HStack gap={5} vAlign="center">
                <DateTile date={event.date} />
                <VStack gap={1}>
                  <Heading level={3}>{event.title}</Heading>
                  <Text>{formatDate(event.date, {weekday: 'long'})}, {event.time}</Text>
                  <Text color="secondary">{event.isSample ? `Sample: ${event.place}` : event.place}</Text>
                </VStack>
              </HStack>
            </VStack>
          ))}
        </VStack>
      </Grid>
    </Band>
  );
}
