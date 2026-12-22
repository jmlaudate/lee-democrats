import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';

export function Shop() {
  return (
    <Band variant="brand">
      <VStack gap={5} style={{minHeight: '46vh'}} justify="center">
        <Heading level={1} color="inherit">The shop is on its way</Heading>
        <Text as="p" size="lg" color="inherit" style={{maxWidth: '34rem'}}>
          There’s nothing for sale yet. Join the mailing list and we’ll tell you when it opens.
        </Text>
        <HStack gap={3} wrap="wrap">
          <Button label="Join the mailing list" variant="on-color" size="lg" href="#join" />
          <Button label="Back to the homepage" variant="outline-on-color" size="lg" href="#home" />
        </HStack>
      </VStack>
    </Band>
  );
}
