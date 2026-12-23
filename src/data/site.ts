// Single source for facts shown across the site. Prices confirmed final (Dec 2026).

export const site = {
  author: 'Canek Acosta',
  title: 'Discovering Wonder',
  genre: 'Archaeological adventure',
  values: 'Hope, integrity, values.',
  license: 'CC BY-NC-ND',
  licenseName: 'Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/legalcode.en',
  // TODO: set to the newsletter provider's subscribe endpoint (Buttondown or Kit).
  newsletterAction: '',
};

export const coverAlt = `Cover of ${site.title}, a novel by ${site.author}: burgundy and gold antique-style cover with Andean artifacts in a circular medallion.`;

export const nav = [
  { label: 'TLDR', href: '/' },
  { label: 'Read Free', href: '/read' },
  { label: 'Buy a Copy', href: '/buy' },
  { label: 'Share and Create', href: '/license' },
  { label: 'About', href: '/about' },
  { label: 'Subscribe', href: '/#newsletter' },
];

// Free edition files. Leave `href` empty until the asset exists: the button
// renders disabled with a "coming soon" tooltip. Set it (e.g. '/files/discovering-wonder.pdf'
// with the file in public/files/) to turn it into a live download. The first
// entry gets the solid (primary) button.
export const downloads: { format: string; href: string }[] = [
  { format: 'EPUB', href: '' },
  { format: 'PDF', href: '' },
];

// Shown under the download buttons. Replace the bracketed placeholders once
// the files exist; leave `mirrorHref` empty until the Internet Archive copy is up.
export const downloadInfo = {
  meta: '[File size / version / date]',
  mirrorLabel: '[Internet Archive link]',
  mirrorHref: '',
};

// Optional support for free readers. Leave an `href` empty until it exists:
// the button renders disabled with a "coming soon" tooltip.
export const support = {
  payWhatYouWantHref: '',
  globalGivingHref: '',
};

// Print editions. Leave an `href` empty until that checkout exists: the button
// renders disabled with a "coming soon" tooltip. `signedHref` is the direct
// (signed) order; `href` is the unsigned copy.
export const printEditions = [
  {
    format: 'Paperback',
    price: '$24.99',
    signedPrice: '$34.99',
    detail: 'Direct + retail',
    signedNote: '[Shipping / stock]',
    href: '',
    signedHref: '',
  },
  {
    format: 'Hardcover',
    price: '$39.99',
    signedPrice: '$49.99',
    detail: 'Gift edition',
    signedNote: '[Gift bundle option]',
    href: '',
    signedHref: '',
  },
];

export const editions = [
  { label: 'Free digital', price: '$0', lines: ['EPUB + PDF', 'Share it with anyone'] },
  ...printEditions.map((e) => ({
    label: e.format,
    price: e.price,
    lines: ['I’m donating all profits from the first year', `Signed ${e.signedPrice} — gives a little more`],
  })),
];

export const pledgeShort = 'I’m donating all profits from the first year.';

export const pledge = `I’m donating all profits from the first year to [PLACEHOLDER CHARITY]. I wrote this to be read, not to make money from it. Read it free. If you want to pay something, pay what feels right. Buy it in print if you like holding a book. A signed copy just gives a little more.`;

// Charity ledger, one entry per quarter, newest first. Leave empty until the
// first quarter closes: the table shows placeholder rows. `receiptHref` links
// the GlobalGiving receipt (e.g. '/files/receipts/2027-q1.pdf' in public/files/).
export const ledger: {
  quarter: string;
  copies: string;
  perCopyCosts: string;
  donated: string;
  receiptHref: string;
}[] = [];
