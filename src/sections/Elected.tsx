import {Center} from '@astryxdesign/core/Center';
import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';
import {SeatMap} from '../SeatMap';
import {commissioners, council, type Official} from '../data/officials';

const portrait = {width: '100%', aspectRatio: '7 / 8', objectFit: 'cover', borderRadius: 'var(--radius-container)'} as const;

const initials = (name: string) => {
  const words = name.split(' ').filter(word => word !== 'Sr.');
  return words[0][0] + words[words.length - 1][0];
};

function Person({person}: {person: Official}) {
  return (
    <VStack gap={3}>
      {person.photo ? (
        <img src={person.photo} alt={person.name} loading="lazy" style={portrait} />
      ) : (
        <Center
          style={{
            ...portrait,
            width: person.isOtherParty ? '60%' : '100%',
            background: person.isOtherParty ? 'var(--color-error)' : 'var(--color-accent)',
            color: person.isOtherParty ? 'var(--color-on-error)' : 'var(--color-on-accent)',
          }}>
          <Heading level={2} accessibilityLevel={6} color="inherit" aria-hidden>
            {initials(person.name)}
          </Heading>
        </Center>
      )}
      <VStack gap={0.5}>
        <Heading level={3} accessibilityLevel={4}>{person.name}</Heading>
        <HStack gap={1} vAlign="center">
          <Text color="secondary">{person.role}</Text>
          {person.map && <SeatMap {...person.map} />}
        </HStack>
        {person.termExpires && <Text color="secondary">Term expires {person.termExpires}</Text>}
        <Link href={person.contact} label={`Contact ${person.name}`} hasUnderline target="_blank" rel="noopener">
          Contact
        </Link>
      </VStack>
    </VStack>
  );
}

function Group({title, people}: {title: string; people: Official[]}) {
  return (
    <VStack gap={5}>
      <Heading level={3}>{title}</Heading>
      <Grid
        columns={4}
        columnGap={4}
        rowGap={8}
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
