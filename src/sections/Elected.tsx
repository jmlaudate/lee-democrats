import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';
import {SeatMap} from '../SeatMap';
import {commissioners, council, type Official} from '../data/officials';
import {site} from '../data/site';

const portrait = {width: '100%', aspectRatio: '7 / 8', objectFit: 'cover', borderRadius: 'var(--radius-container)'} as const;

/** Spans a photo row and a text row of the group's grid, so names line up even beside someone without a photo. */
function Person({person}: {person: Official}) {
  return (
    <Grid style={{gridRow: 'span 2', gridTemplateColumns: 'minmax(0, 1fr)', gridTemplateRows: 'subgrid', rowGap: 'inherit'}}>
      {person.photo && <img src={person.photo} alt={person.name} loading="lazy" style={portrait} />}
      <VStack gap={0.5} style={{gridRow: 2, paddingBlockEnd: 'var(--spacing-5)'}}>
        <Heading level={3} accessibilityLevel={4}>{person.name}</Heading>
        <HStack gap={1} vAlign="center">
          <Text color="secondary">{person.role}</Text>
          {person.map && <SeatMap {...person.map} />}
        </HStack>
        {person.termExpires && <Text color="secondary">Term expires {person.termExpires}</Text>}
        {person.contact && (
          <Link href={person.contact} label={`Contact ${person.name}`} hasUnderline target="_blank" rel="noopener">
            Contact
          </Link>
        )}
        {person.isRecruiting && (
          <Button
            label="Interested in Running for this Seat?"
            aria-label={`Interested in Running for this Seat? ${person.role.split(',')[0]}, held by ${person.name}`}
            variant="primary"
            href={site.contact}
            target="_blank"
            rel="noopener"
            style={{
              height: 'auto',
              whiteSpace: 'normal',
              textAlign: 'center',
              paddingBlock: 'var(--spacing-2)',
              marginBlockStart: 'var(--spacing-2)',
            }}
          />
        )}
      </VStack>
    </Grid>
  );
}

function Group({title, people}: {title: string; people: Official[]}) {
  return (
    <VStack gap={5}>
      <Heading level={3}>{title}</Heading>
      <Grid
        columns={4}
        columnGap={4}
        rowGap={3}
        style={{gridTemplateColumns: 'repeat(auto-fill, minmax(max(9.5rem, 21%), 1fr))'}}>
        {people.map(person => <Person key={person.name} person={person} />)}
      </Grid>
    </VStack>
  );
}

export function Elected() {
  return (
    <Band id="elected">
      <VStack gap={4}>
        <Heading level={2}>Your elected Democrats</Heading>
        <Text as="p" color="secondary" style={{maxWidth: '38rem'}}>
          They live here and they work for you. Reach out about what matters on your street.
        </Text>
      </VStack>
      <Group title="Lee County Board of Commissioners" people={commissioners} />
      <Group title="Sanford City Council" people={council} />
    </Band>
  );
}
