import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/** The site has one look, taken from the blue and red of the party's logo. */
export const colorModes = ['light'];

const BLUE = '#1026A0';
const NAVY = '#0A1766';
const RED = '#D3122E';
const WHITE = '#FFFFFF';
const INK = '#0B1030';

const headline = {fontWeight: '800', letterSpacing: '-0.025em'};

export const leeTheme = defineTheme({
  name: 'lee',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.2},
    body: {family: 'Red Hat Text Variable', fallbacks: 'Arial, sans-serif'},
    heading: {family: 'Red Hat Display Variable', fallbacks: 'Arial, sans-serif'},
  },
  radius: {base: 4, multiplier: 1},
  tokens: {
    '--color-accent': [BLUE, BLUE],
    '--color-on-accent': [WHITE, WHITE],
    '--color-text-accent': [BLUE, BLUE],
    '--color-icon-accent': [BLUE, BLUE],
    '--color-text-primary': [INK, INK],
    '--color-text-secondary': ['#444A6B', '#444A6B'],
    '--color-background-body': [WHITE, WHITE],
    '--color-background-surface': [WHITE, WHITE],
    '--color-error': [RED, RED],
    '--color-on-error': [WHITE, WHITE],
    '--radius-inner': '8px',
    '--radius-element': '12px',
    '--radius-container': '20px',
    '--size-element-lg': '52px',
    '--size-element-md': '44px',
  },
  components: {
    heading: {
      base: headline,
      'level:1': {fontWeight: '800', fontSize: 'clamp(2.75rem, 6vw, 5.5rem)', lineHeight: '0.98'},
      'level:2': {fontWeight: '800', fontSize: 'clamp(2.125rem, 4vw, 3.5rem)', lineHeight: '1.04'},
      'level:3': {fontWeight: '800', fontSize: '1.375rem', lineHeight: '1.2', letterSpacing: '-0.01em'},
    },
    button: {
      base: {fontWeight: '700', paddingInline: '22px'},
      'variant:donate': {backgroundColor: RED, color: WHITE},
      'variant:on-color': {backgroundColor: WHITE, color: BLUE},
      'variant:outline-on-color': {
        backgroundColor: 'transparent',
        color: WHITE,
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: WHITE,
      },
    },
    section: {
      'variant:brand': {backgroundColor: BLUE, color: WHITE},
      'variant:navy': {backgroundColor: NAVY, color: WHITE},
      'variant:red': {backgroundColor: RED, color: WHITE},
    },
    'top-nav': {base: {paddingInline: 'max(5vw, 12px)'}},
    'top-nav-item': {base: {fontWeight: '600'}},
  },
});
