import {Button} from '@astryxdesign/core/Button';
import {Section} from '@astryxdesign/core/Section';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import photo from '../assets/hero.jpg';

export function Hero() {
  return (
    <Section variant="brand" padding={0}>
      <HStack wrap="wrap">
        <VStack
          gap={6}
          justify="center"
          style={{flex: '1 1 26rem', minWidth: 0, paddingBlock: 'clamp(3rem, 7vw, 7rem)', paddingInline: 'max(5vw, var(--spacing-5)) clamp(1.25rem, 4vw, 4rem)'}}>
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
          style={{flex: '1.35 1 26rem', minWidth: 0, width: '100%', maxHeight: '46rem', aspectRatio: '4 / 3', objectFit: 'cover'}}
        />
      </HStack>
    </Section>
  );
}
