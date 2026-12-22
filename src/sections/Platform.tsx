import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import cookout from '../assets/cookout.jpg';
import downtown from '../assets/downtown.jpg';
import {Band} from '../Band';
import {priorities} from '../data/site';

const photo = {width: '100%', height: 'clamp(16rem, 34vw, 28rem)', objectFit: 'cover', borderRadius: 'var(--radius-container)'} as const;

export function Platform() {
  return (
    <Band id="platform" variant="navy">
      <Grid columns={{minWidth: 320, max: 2}} gap={8} align="end">
        <Heading level={2} color="inherit" textWrap="balance">
          The American Dream should be open to everyone here
        </Heading>
        <VStack gap={4} hAlign="start">
          <Text as="p" size="lg" color="inherit">
            Every person deserves a fair chance to succeed, whatever their background. We organize,
            volunteer and show up all year to make that true in Lee County.
          </Text>
          <Link href="#about" label="See more about the party" size="lg" weight="bold" color="inherit" hasUnderline>
            See more
          </Link>
        </VStack>
      </Grid>
      <Grid columns={{minWidth: 320, max: 2}} gap={4}>
        <img src={downtown} alt="Party members at a tent in downtown Sanford beside a Lee Co. Democratic Party sign" style={photo} />
        <img src={cookout} alt="Three volunteers serving food at a party cookout" style={photo} />
      </Grid>
      <Grid columns={{minWidth: 220, max: 4}} gap={6}>
        {priorities.map(item => (
          <VStack gap={2} key={item.title}>
            <Heading level={3} color="inherit">{item.title}</Heading>
            <Text as="p" color="inherit">{item.text}</Text>
          </VStack>
        ))}
      </Grid>
    </Band>
  );
}
