// The sites a "Wereld nu" source may link to (design 2026-12-18, section 4.3), with their tier. The validator
// refuses any other site, and the app shows a link only for a site on this list. A subdomain counts as its site.
// Tier A: official and primary. B: news with a corrections policy. C: a think tank or institute with a position,
// for a view only. party: someone's own statement about itself (a company, a union, an employers' organisation):
// shown as such, never one of the two sources of a contested fact. A new site is added here, in a reviewed change.
const sites = (tier, list) => Object.fromEntries(list.split(' ').map((d) => [d, tier]));

export const NOW_SITES = {
  ...sites('A', 'cbs.nl europa.eu ecb.europa.eu ec.europa.eu consilium.europa.eu europarl.europa.eu dnb.nl cpb.nl afm.nl acm.nl imf.org worldbank.org oecd.org iea.org wto.org un.org who.int nato.int ipcc.ch wmo.int knmi.nl meteo.be rivm.nl rijksoverheid.nl officielebekendmakingen.nl tweedekamer.nl eerstekamer.nl kiesraad.nl scp.nl'),
  ...sites('B', 'nos.nl reuters.com apnews.com pbs.org bbc.com bbc.co.uk ft.com nrc.nl volkskrant.nl fd.nl rd.nl economist.com nbcnews.com france24.com euronews.com aljazeera.com vrt.be weeronline.nl accountant.nl thenextweb.com theartnewspaper.com abcnews.com security.nl kyivindependent.com space.com lcp.fr'),
  ...sites('C', 'clingendael.org bruegel.org hcss.nl'),
  ...sites('party', 'asml.com shell.com unilever.com philips.com aholddelhaize.com intersolve.nl awvn.nl vno-ncw.nl mkb.nl fnv.nl cnv.nl status.intersolve.com'),
};
// Two addresses of one organisation are one source.
const SAME = { 'bbc.co.uk': 'bbc.com', 'status.intersolve.com': 'intersolve.nl' };

// { host, tier, org } for an https address on a listed site, else null. No user name, password or port.
export function nowSite(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  if (typeof url !== 'string' || !url.startsWith('https://') || u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  const match = Object.keys(NOW_SITES).filter((d) => u.hostname === d || u.hostname.endsWith(`.${d}`)).sort((a, b) => b.length - a.length)[0];
  return match ? { host: u.hostname, tier: NOW_SITES[match], org: SAME[match] || match, href: u.href } : null;
}
