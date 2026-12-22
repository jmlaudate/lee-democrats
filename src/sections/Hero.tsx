import {Button} from '@astryxdesign/core/Button';
import {Section} from '@astryxdesign/core/Section';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import photo from '../assets/hero.jpg';

export function Hero() {
  return (
    <Section variant="brand" padding={0}>
      <HStack wrap="wrap" vAlign="center" gap={8} style={{paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)', paddingInline: 'max(5vw, var(--spacing-5))'}}>
        <VStack
          gap={6}
          justify="center"
          style={{flex: '1 1 min(100%, 24rem)', minWidth: 0}}>
          <Heading level={1} color="inherit" textWrap="balance">
            Opportunity for all of Lee County
          </Heading>
          <Text as="p" size="lg" color="inherit" style={{maxWidth: '32rem'}}>
            We’re your neighbors in Sanford, Broadway and every community in between, working for
            good jobs, strong schools and health care within everyone’s reach.
          </Text>
          <HStack gap={3} wrap="wrap">
            <Button label="Join the mailing list" variant="on-color" size="lg" href="#join" />
            <Button label="See upcoming events" variant="outline-on-color" size="lg" href="#events" />
          </HStack>
        </VStack>
        <img
          src={photo}
          alt="Eight Lee County Democrats standing together in front of the North Carolina state seal"
          style={{flex: '1.35 1 min(100%, 24rem)', minWidth: 0, width: '100%', maxHeight: '46rem', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 'var(--radius-container)'}}
        />
      </HStack>
    </Section>
  );
}
