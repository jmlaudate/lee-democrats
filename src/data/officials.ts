import akinosho from '../assets/akinosho.jpg';
import buckels from '../assets/buckels.jpg';
import dabbs from '../assets/dabbs.jpg';
import ferguson from '../assets/ferguson.jpg';
import joyce from '../assets/joyce.jpg';
import laudate from '../assets/laudate.jpg';
import lovick from '../assets/lovick.jpg';
import petty from '../assets/petty.jpg';
import reives from '../assets/reives.jpg';
import rhodes from '../assets/rhodes.jpg';
import salmon from '../assets/salmon.jpg';
import type {SeatMapProps} from '../SeatMap';
import {maps} from './maps';

export type Official = {name: string; role: string; photo?: string; contact: string; /** Year the current term ends. The line is hidden until it is known. */ termExpires?: number; /** The seat's area and its highlighted map, for the map pop-up. */ map?: SeatMapProps; /** Shows a smaller red box in place of a photo. */ isOtherParty?: boolean};

const roster = 'https://leecountync.gov/government/board_of_commissions/comm_roster.php';
const city = (id: number) => `https://www.sanfordnc.net/directory.aspx?EID=${id}`;

export const commissioners: Official[] = [
  {name: 'Robert Reives Sr.', role: 'Chair, District 1', photo: reives, contact: roster, termExpires: 2030, map: maps.district1},
  {name: 'Mark Lovick', role: 'Vice Chair, At-large', photo: lovick, contact: roster, termExpires: 2028, map: maps.county},
  {name: 'Jamey Laudate', role: 'District 4', photo: laudate, contact: roster, termExpires: 2030, map: maps.district4},
  {name: 'Bob Joyce', role: 'At-large', photo: joyce, contact: roster, termExpires: 2028, map: maps.county},
  {name: 'Samantha Martin', role: 'At-large, Republican', contact: roster, termExpires: 2028, map: maps.county, isOtherParty: true},
  {name: 'Kirk Smith', role: 'District 2, Republican', contact: roster, termExpires: 2030, map: maps.district2, isOtherParty: true},
  {name: 'Andre Knecht', role: 'District 3, Republican', contact: roster, termExpires: 2030, map: maps.district3, isOtherParty: true},
];

export const council: Official[] = [
  {name: 'Rebecca Wyhof Salmon', role: 'Mayor', photo: salmon, contact: city(85), termExpires: 2029, map: maps.city},
  {name: 'Byron Buckels', role: 'Mayor Pro Tem, Ward 4', photo: buckels, contact: 'https://www.sanfordnc.net/313/City-Council', termExpires: 2027, map: maps.ward4},
  {name: 'Linda Rhodes', role: 'At-large', photo: rhodes, contact: city(171), termExpires: 2029, map: maps.city},
  {name: 'Walter Ferguson', role: 'At-large', photo: ferguson, contact: city(79), termExpires: 2027, map: maps.city},
  {name: 'Mark Akinosho', role: 'Ward 1', photo: akinosho, contact: city(170), termExpires: 2029, map: maps.ward1},
  {name: 'Chris Petty', role: 'Ward 3', photo: petty, contact: city(83), termExpires: 2029, map: maps.ward3},
  {name: 'Jean Dabbs', role: 'Ward 5', photo: dabbs, contact: city(177), termExpires: 2027, map: maps.ward5},
  {name: 'Charles Taylor', role: 'Ward 2, Republican', contact: city(82), termExpires: 2027, map: maps.ward2, isOtherParty: true},
];
