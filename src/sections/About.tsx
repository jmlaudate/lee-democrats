import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import exhibitHall from '../assets/exhibit-hall.jpg';
import fair from '../assets/fair.jpg';
import judging from '../assets/judging.jpg';
import {Band} from '../Band';
import {positions, site, volunteerRoles} from '../data/site';

const photo = {
  width: '100%',
  height: 'clamp(18rem, 30vw, 26rem)',
  objectFit: 'cover',
  borderRadius: 'var(--radius-container)',
} as const;

export function About() {
  return (
    <>
      <Band variant="navy">
        <Grid columns={{minWidth: 320, max: 2}} gap={8} align="center">
          <VStack gap={6}>
            <Heading level={1} color="inherit" textWrap="balance">Neighbors working for Lee County</Heading>
            <Text as="p" size="lg" color="inherit">
              The Lee County Democratic Party brings together people who share the values of
              equality, justice and inclusion. We organize grassroots campaigns, support local
              candidates and push for economic and social reforms that help everyone here.
            </Text>
          </VStack>
          <img src={exhibitHall} alt="Four Lee County Democrats outside the exhibit hall at the Lee Regional Fair" style={{...photo, height: 'clamp(20rem, 38vw, 32rem)'}} />
        </Grid>
      </Band>

      <Band>
        <Heading level={2}>What we stand for</Heading>
        <Grid columns={{minWidth: 280, max: 3}} columnGap={8} rowGap={8}>
          {positions.map(item => (
            <VStack gap={2} key={item.title}>
              <Heading level={3}>{item.title}</Heading>
              <Text as="p" color="secondary">{item.text}</Text>
            </VStack>
          ))}
        </Grid>
      </Band>

      <Band variant="brand">
        <Grid columns={{minWidth: 320, max: 2}} gap={8}>
          <VStack gap={2}>
            <Heading level={2} color="inherit" textWrap="balance">A message from our chair</Heading>
            <Text color="inherit" size="lg">Caleb Hudzik, Chair</Text>
          </VStack>
          <VStack as="blockquote" gap={4}>
            <Text as="p" size="lg" color="inherit">
              “Protecting the American Dream means ensuring that every individual, regardless of
              their background, has a fair chance to succeed through hard work and determination.
              This requires a strong commitment to promoting economic mobility by expanding access
              to good-paying jobs and career advancement. It also means investing in quality
              education for all, from early childhood through higher education, so that everyone has
              the tools to thrive in a competitive economy.
            </Text>
            <Text as="p" size="lg" color="inherit">
              Accessible, affordable healthcare is essential for families to live with dignity and
              security, while safe and affordable housing provides the stability needed to pursue
              personal and professional goals. By strengthening these pillars, we can preserve the
              promise of the American Dream for future generations.”
            </Text>
          </VStack>
        </Grid>
      </Band>

      <Band>
        <Grid columns={{minWidth: 320, max: 2}} gap={8} align="end">
          <Heading level={2} textWrap="balance">Part of the community all year</Heading>
          <Text as="p" size="lg" color="secondary">
            Progress starts at the community level. We support local initiatives, build partnerships
            that strengthen our neighborhoods, and work alongside the people we serve.
          </Text>
        </Grid>
        <Grid columns={{minWidth: 320, max: 2}} gap={4}>
          <img src={judging} alt="Three people in red aprons judging entries at a community event" style={photo} />
          <img src={fair} alt="Two women smiling inside a Lee Regional Fair photo frame" style={photo} />
        </Grid>
      </Band>

      <Band variant="navy">
        <Heading level={2} color="inherit">Ways to help</Heading>
        <Grid columns={{minWidth: 280, max: 3}} columnGap={8} rowGap={8}>
          {volunteerRoles.map(item => (
            <VStack gap={2} key={item.title}>
              <Heading level={3} color="inherit">{item.title}</Heading>
              <Text as="p" color="inherit">{item.text}</Text>
            </VStack>
          ))}
        </Grid>
        <HStack gap={3} wrap="wrap">
          <Button label="Join the mailing list" variant="on-color" size="lg" href="#join" />
          <Button label="Donate" variant="outline-on-color" size="lg" href={site.donate} target="_blank" rel="noopener" />
        </HStack>
        <Text as="p" color="inherit">
          You can also call {site.phone} or stop by {site.street}, {site.city}.
        </Text>
      </Band>
    </>
  );
}
