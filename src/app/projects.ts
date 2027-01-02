export type Project = {
  client: string
  tone: string
  href: string
  text: string
  figure: string
  note: string
  link: string
  art: { src: string; width: number; height: number }
  layout: string
}

export const PROJECTS: Project[] = [
  {
    client: 'A J Trust',
    tone: 'sand',
    href: '/work/a-j-trust',
    text: 'A consultancy for Indian students who want to study medicine abroad. I built the website they find on Google and the panel where every enquiry lands.',
    figure: '1,202',
    note: 'Google clicks in August 2026, the best month so far. In April it was 70.',
    link: 'See how I built it',
    art: { src: '/work/card-a-j-trust.webp', width: 1100, height: 1227 },
    layout: 'suitcase',
  },
  {
    client: 'Rise Chemical',
    tone: 'bar-coral',
    href: '/work/rise-chemical',
    text: 'A Delhi company that supplies water treatment plants with chemicals in bulk. I built the website and wrote eight guides that answer what its buyers ask Google.',
    figure: '195',
    note: 'Google clicks in the 28 days to 27 December 2026. The eight months before October brought 93.',
    link: 'See how I built it',
    art: { src: '/work/card-rise.webp', width: 2400, height: 1013 },
    layout: 'water',
  },
  {
    client: 'AJ Medical Academy',
    tone: 'bar-dark',
    href: '/work/aj-medical-academy',
    text: 'An exam platform for Indian students who study medicine abroad. If the connection drops in the middle of a mock exam, their answers are still there.',
    figure: '11,405',
    note: 'Practice questions in its bank in October 2026. A full mock exam uses 300 of them.',
    link: 'See how I built it',
    art: { src: '/work/card-ajma.webp', width: 1700, height: 867 },
    layout: 'ribbon',
  },
  {
    client: 'SoldXP',
    tone: 'sand',
    href: '/work/soldxp',
    text: 'A Delhi retailer of new and used consoles, games and cameras. I built its online store, where a buyer can pay 10% now and give the courier the rest.',
    figure: '17 days',
    note: 'From the first line of code to the first online order, in December 2026.',
    link: 'See how I built it',
    art: { src: '/work/card-soldxp.webp', width: 1000, height: 1394 },
    layout: 'pad',
  },
  {
    client: 'Neha Glass',
    tone: 'bar-coral',
    href: '/work/neha-glass',
    text: 'A glassware manufacturer with its own factory in Firozabad. Its bulk buyers choose designs on the website and send one enquiry for all of them.',
    figure: '414',
    note: 'Designs in the online catalogue on 1\u00a0January\u00a02027.',
    link: 'See how I built it',
    art: { src: '/work/card-neha.webp', width: 2400, height: 1216 },
    layout: 'ribbon blown',
  },
  {
    client: 'AJSMC',
    tone: 'sand',
    href: '/work/ajsmc',
    text: 'A hospital in Egmore, Chennai, with 29 doctors in 12 departments. I built its website and the health guides people find on Google.',
    figure: '24,272',
    note: 'Times Google showed the site in December\u00a02026. In October it was 8,894.',
    link: 'See how I built it',
    art: { src: '/work/card-ajsmc-dna.webp', width: 1171, height: 1263 },
    layout: 'suitcase roof',
  },
]
