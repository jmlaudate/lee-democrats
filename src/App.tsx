import {useEffect, useState, type ReactNode} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack} from '@astryxdesign/core/Stack';
import {TopNav, TopNavHeading, TopNavItem} from '@astryxdesign/core/TopNav';
import logo from './assets/logo.png';
import {nav, site} from './data/site';
import {About} from './sections/About';
import {Donate} from './sections/Donate';
import {Elected} from './sections/Elected';
import {Events} from './sections/Events';
import {Footer} from './sections/Footer';
import {Hero} from './sections/Hero';
import {Join} from './sections/Join';
import {Platform} from './sections/Platform';
import {Shop} from './sections/Shop';
import {Vote} from './sections/Vote';
import {FacebookIcon, InstagramIcon} from './SocialIcons';

/** Pages of their own. Every other hash is a section of the homepage. */
const pages: Record<string, (() => ReactNode) | undefined> = {'#about': About, '#shop': Shop};

export function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);

  const Page = pages[hash];
  useEffect(() => {
    const target = Page ? null : document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else scrollTo(0, 0);
  }, [hash, Page]);

  return (
    <AppShell
      height="auto"
      variant="surface"
      mobileNav={{breakpoint: 'lg'}}
      topNav={
        <TopNav
          label="Main"
          heading={
            <TopNavHeading
              headingHref="#home"
              logoLabel="Lee Democrats home"
              logo={<img src={logo} alt="" style={{height: 'clamp(2.5rem, 13vw, 3.25rem)', width: 'auto', aspectRatio: '582 / 375', objectFit: 'contain'}} />}
            />
          }
          endContent={
            <HStack vAlign="center">
              <Button label="Facebook" isIconOnly variant="ghost" icon={<Icon icon={FacebookIcon} size="lg" color="accent" />} href={site.facebook} target="_blank" rel="noopener" />
              <Button label="Instagram" isIconOnly variant="ghost" icon={<Icon icon={InstagramIcon} size="lg" color="accent" />} href={site.instagram} target="_blank" rel="noopener" />
              <Button label="Donate" variant="donate" style={{paddingInline: 'clamp(10px, 4vw, 22px)', marginInlineStart: 'var(--spacing-1)'}} href={site.donate} target="_blank" rel="noopener" />
            </HStack>
          }>
          {nav.map(item => (
            <TopNavItem key={item.href} label={item.label} href={item.href} isSelected={Page !== undefined && item.href === hash} />
          ))}
        </TopNav>
      }>
      {Page ? (
        <Page />
      ) : (
        <>
          <Hero />
          <Events />
          <Platform />
          <Elected />
          <Vote />
          <Join />
          <Donate />
        </>
      )}
      <Footer />
    </AppShell>
  );
}
