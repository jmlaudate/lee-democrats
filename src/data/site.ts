export const site = {
  name: 'Lee County Democratic Party',
  street: '140 N. Steele St., Suite 8',
  city: 'Sanford, NC 27330',
  mail: 'PO Box 5011, Sanford, NC 27331',
  phone: '919.718.4914',
  /** The current site's form. Point this at the new site's own form before that site is replaced. */
  contact: 'https://leedemocrats.net/contact-us/',
  donate: 'https://secure.actblue.com/donate/lee-county-democratic-party-2',
  facebook: 'https://www.facebook.com/leedemocrats',
  instagram: 'https://www.instagram.com/leecountydemocrats',
};

export const nav = [
  {label: 'About', href: '#about'},
  {label: 'Events', href: '#events'},
  {label: 'Elected Democrats', href: '#elected'},
  {label: 'Vote', href: '#vote'},
  {label: 'Shop', href: '#shop'},
];

export const priorities = [
  {title: 'Good jobs', text: 'Career opportunities that let people build a life here.'},
  {title: 'Strong schools', text: 'Quality education, from early childhood through higher education.'},
  {title: 'Health care', text: 'Care that every family can reach and afford.'},
  {title: 'A clean environment', text: 'Air, water and land we can pass on to the next generation.'},
];

export const voterLinks = [
  {
    title: 'Register to vote',
    text: 'See who can register in North Carolina and the ways to do it.',
    label: 'Register',
    href: 'https://www.ncsbe.gov/registering',
  },
  {
    title: 'Check your registration',
    text: 'Look up your record, polling place and sample ballot.',
    label: 'Look yourself up',
    href: 'https://vt.ncsbe.gov/RegLkup/',
  },
  {
    title: 'Bring a photo ID',
    text: 'See which IDs are accepted and what to do if you don’t have one.',
    label: 'See accepted IDs',
    href: 'https://www.ncsbe.gov/voting/voter-id',
  },
];

/** Longer versions of the priorities, for the About page. */
export const positions = [
  {title: 'Economic opportunity', text: 'We want good-paying jobs, room to advance and a local economy that rewards hard work, so people can put down roots here.'},
  {title: 'Quality education', text: 'We support strong public education for everyone, from early childhood through higher education.'},
  {title: 'Accessible health care', text: 'Families need care they can reach and afford to live with dignity and security.'},
  {title: 'Affordable housing', text: 'Safe homes at prices people can pay give families the stability to pursue their goals.'},
  {title: 'Environmental sustainability', text: 'We want to protect the air, water and land that Lee County depends on.'},
  {title: 'Equality and inclusion', text: 'We work to bring underrepresented voices into the decisions that affect them.'},
];

export const volunteerRoles = [
  {title: 'Greet voters at the polls', text: 'Say hello and hand out candidate literature.'},
  {title: 'Canvass and make calls', text: 'Talk with neighbors at the door or by phone.'},
  {title: 'Register new voters', text: 'Help people get on the rolls before the deadline.'},
  {title: 'Work at headquarters', text: 'Organize the office and coordinate with candidates.'},
  {title: 'Create social media content', text: 'Share what the party is doing around the county.'},
  {title: 'Raise money', text: 'Help fund the work and local campaigns.'},
];
