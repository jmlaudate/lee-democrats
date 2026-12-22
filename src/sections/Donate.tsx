import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Band} from '../Band';
import {site} from '../data/site';

export function Donate() {
  return (
    <Band id="donate" variant="red">
      <Grid columns={{minWidth: 320, max: 2}} gap={8} align="end">
        <Heading level={2} color="inherit" textWrap="balance">
          Local campaigns run on local support
        </Heading>
        <VStack gap={4} hAlign="start">
          <Text as="p" size="lg" color="inherit">
            Give once, or become a sustaining member with a monthly gift.
          </Text>
          <Button label="Donate on ActBlue" variant="on-color" size="lg" href={site.donate} target="_blank" rel="noopener" />
          <Text as="p" color="inherit">Prefer to mail a check? Send it to {site.name}, {site.mail}.</Text>
        </VStack>
      </Grid>
    </Band>
  );
}
