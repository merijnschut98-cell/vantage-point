// The sites a "Wereld nu" source may link to (design 2026-12-18, section 4.3), with their tier. The validator
// refuses any other site, and the app shows a link only for a site on this list. A subdomain counts as its site.
// Tier A: official and primary, or a company's own publications. B: news with a corrections policy.
// C: a think tank or institute with a position: for a view only. A new site is added here, in a reviewed change.
const sites = (tier, list) => Object.fromEntries(list.split(' ').map((d) => [d, tier]));

export const NOW_SITES = {
  ...sites('A', 'cbs.nl europa.eu ecb.europa.eu ec.europa.eu consilium.europa.eu europarl.europa.eu dnb.nl cpb.nl afm.nl acm.nl imf.org worldbank.org oecd.org iea.org wto.org un.org who.int nato.int ipcc.ch wmo.int knmi.nl rivm.nl rijksoverheid.nl officielebekendmakingen.nl tweedekamer.nl eerstekamer.nl kiesraad.nl scp.nl asml.com shell.com unilever.com philips.com aholddelhaize.com'),
  ...sites('B', 'nos.nl reuters.com apnews.com bbc.com bbc.co.uk ft.com nrc.nl volkskrant.nl fd.nl economist.com'),
  ...sites('C', 'clingendael.org bruegel.org hcss.nl'),
};
// Two addresses of one organisation are one source.
const SAME = { 'bbc.co.uk': 'bbc.com' };

// { host, tier, org } for an https address on a listed site, else null. No user name, password or port.
export function nowSite(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  if (typeof url !== 'string' || !url.startsWith('https://') || u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  const match = Object.keys(NOW_SITES).filter((d) => u.hostname === d || u.hostname.endsWith(`.${d}`)).sort((a, b) => b.length - a.length)[0];
  return match ? { host: u.hostname, tier: NOW_SITES[match], org: SAME[match] || match, href: u.href } : null;
}
