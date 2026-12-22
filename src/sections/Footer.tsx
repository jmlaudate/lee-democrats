import {Grid} from '@astryxdesign/core/Grid';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import logo from '../assets/logo.png';
import {Band} from '../Band';
import {nav, site} from '../data/site';

export function Footer() {
  return (
    <Band>
      <Grid columns={{minWidth: 200, max: 4}} gap={8}>
        <img src={logo} alt="Lee Democrats" style={{width: '11rem'}} />
        <VStack gap={1}>
          <Text weight="bold">Visit or call</Text>
          <Text>{site.street}</Text>
          <Text>{site.city}</Text>
          <Text>{site.phone}</Text>
        </VStack>
        <VStack gap={1}>
          <Text weight="bold">On this site</Text>
          {nav.map(item => <Link key={item.href} href={item.href} color="primary">{item.label}</Link>)}
        </VStack>
        <VStack gap={1}>
          <Text weight="bold">Follow us</Text>
          <Link href={site.facebook} color="primary" target="_blank" rel="noopener">Facebook</Link>
          <Link href={site.instagram} color="primary" target="_blank" rel="noopener">Instagram</Link>
        </VStack>
      </Grid>
      <Text type="supporting" color="secondary">
        © {new Date().getFullYear()} {site.name}
      </Text>
    </Band>
  );
}
