import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';
import {nextElection, voterLinks} from '../data/site';

export function Vote() {
  return (
    <Band id="vote" variant="brand">
      <Heading level={2} color="inherit">Get ready to vote</Heading>
      <Grid columns={{minWidth: 260, max: 3}} gap={8}>
        {voterLinks.map(item => (
          <VStack gap={4} key={item.title} hAlign="start" justify="between">
            <VStack gap={2}>
              <Heading level={3} color="inherit">{item.title}</Heading>
              <Text as="p" color="inherit">{item.text}</Text>
            </VStack>
            <Button label={item.label} variant="on-color" size="lg" href={item.href} target="_blank" rel="noopener" />
          </VStack>
        ))}
      </Grid>
      <VStack
        gap={2}
        padding={6}
        style={{
          borderRadius: 'var(--radius-container)',
          background: 'var(--color-error)',
          color: 'var(--color-on-error)',
        }}>
        <Heading level={3} color="inherit">Next Election</Heading>
        <Text as="p" size="lg" color="inherit">{nextElection}</Text>
      </VStack>
      <Text as="p" color="inherit">
        Questions about voting in Lee County? The Board of Elections is at 1503 Elm Street, Sanford.{' '}
        <Link href="https://leecountync.gov/departments/elections" color="inherit" hasUnderline target="_blank" rel="noopener">
          Visit its website
        </Link>
      </Text>
    </Band>
  );
}
