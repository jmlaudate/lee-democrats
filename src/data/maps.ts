import district1 from '../assets/district-1.png';
import district2 from '../assets/district-2.png';
import district3 from '../assets/district-3.png';
import district4 from '../assets/district-4.png';
import county from '../assets/district-at-large.png';
import ward1 from '../assets/ward-1.png';
import ward2 from '../assets/ward-2.png';
import ward3 from '../assets/ward-3.png';
import ward4 from '../assets/ward-4.png';
import ward5 from '../assets/ward-5.png';
import city from '../assets/ward-city.png';
import type {SeatMapProps} from '../SeatMap';

const documents = 'https://cms5.revize.com/revize/leecounty/Document%20Center/Department/';
const countySource = {
  label: 'Open the county’s full map (PDF)',
  href: `${documents}Election/commissioner_districts_1.pdf`,
};
const wardSource = {
  label: 'Open the full ward map (PDF)',
  href: `${documents}Gis%20Strategic%20Services/Map%20Gallery/Ward%20Map%2020250326.pdf`,
};

const district = (number: number, image: string): SeatMapProps => ({
  title: `Commissioner District ${number}`,
  area: `District ${number}`,
  image,
  source: countySource,
});
const ward = (number: number, image: string): SeatMapProps => ({
  title: `Sanford Ward ${number}`,
  area: `Ward ${number}`,
  image,
  source: wardSource,
});

export const maps = {
  district1: district(1, district1),
  district2: district(2, district2),
  district3: district(3, district3),
  district4: district(4, district4),
  county: {title: 'At-large seats', area: 'all of Lee County', image: county, source: countySource},
  ward1: ward(1, ward1),
  ward2: ward(2, ward2),
  ward3: ward(3, ward3),
  ward4: ward(4, ward4),
  ward5: ward(5, ward5),
  city: {title: 'Citywide seats', area: 'all of Sanford', image: city, source: wardSource},
} satisfies Record<string, SeatMapProps>;
