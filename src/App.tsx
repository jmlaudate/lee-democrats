import {useEffect, useState} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Button} from '@astryxdesign/core/Button';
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
import {Shop} from './sections/Shop';
import {Vote} from './sections/Vote';

export function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);

  const isShop = hash === '#shop';
  useEffect(() => {
    const target = isShop ? null : document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else scrollTo(0, 0);
  }, [hash, isShop]);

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
              logo={<img src={logo} alt="" style={{height: '3.25rem', width: 'auto'}} />}
            />
          }
          endContent={
            <Button label="Donate" variant="donate" href={site.donate} target="_blank" rel="noopener" />
          }>
          {nav.map(item => (
            <TopNavItem key={item.href} label={item.label} href={item.href} isSelected={isShop && item.href === '#shop'} />
          ))}
        </TopNav>
      }>
      {isShop ? (
        <Shop />
      ) : (
        <>
          <Hero />
          <Events />
          <About />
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
