import { TEAMS_DATA } from './teamData';
import { TeamInfo } from './types';

const SUBTEAM_ALIASES: Record<string, string[]> = {
  'learning-academic-team': [
    'learning-team',
    'learning-academic-team',
    'learning',
    'learning-and-academic-operations-team',
    'administrative-teams',
  ],
  'consultant-team': [
    'consultant-team',
    'consultant',
    'consultants',
  ],
  'human-strategy-team': [
    'human-strategy-team',
    'human-strategy',
    'hr-team',
    'hr',
  ],
  'executive-assistant-team': [
    'assistant-team',
    'executive-assistant-team',
    'executive-assistant',
    'assistant',
  ],
  'operational-support-team': [
    'operational-team',
    'operational-support-team',
    'operational-support',
    'operations-team',
    'operations',
  ],
  'marketing-team': [
    'marketing-team',
    'marketing',
  ],
};

function cleanSegment(raw: string): string {
  try {
    return decodeURIComponent(raw)
      .toLowerCase()
      .replace(/^\/+|\/+$/g, '')
      .trim();
  } catch {
    return raw
      .toLowerCase()
      .replace(/^\/+|\/+$/g, '')
      .trim();
  }
}

export function getCanonicalSubteamSegment(team: TeamInfo): string {
  const parts = team.slug.split('/').filter(Boolean);
  return parts[parts.length - 1] || team.id;
}

/**
 * Matches a single subteam segment (e.g. "learning-team", "consultant-team", "assistant-team")
 * or a full path (e.g. "/our-people/learning-team/") to a TeamInfo entry.
 */
export function resolveTeamBySegment(segmentOrSlug: string): TeamInfo | null {
  if (!segmentOrSlug) return null;

  // Strip query string and hash if passed as a full URL/path
  const withoutQueryOrHash = segmentOrSlug.split('?')[0].split('#')[0];
  const normalizedPath = cleanSegment(withoutQueryOrHash);
  if (!normalizedPath) return null;

  // Extract the trailing segment (handles "/our-people/learning-team", "our-people/learning-team", or "learning-team")
  const segments = normalizedPath.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1] || '';

  // Ignore base route names so "/our-people" itself never matches a subteam
  if (['our-people', 'our-team', 'our-teams', 'meet-our-team'].includes(lastSegment)) {
    return null;
  }

  for (const team of TEAMS_DATA) {
    const canonicalSegment = getCanonicalSubteamSegment(team).toLowerCase();
    const aliases = SUBTEAM_ALIASES[team.id] || [canonicalSegment, team.id.toLowerCase()];

    if (
      normalizedPath === cleanSegment(team.slug) ||
      lastSegment === canonicalSegment ||
      lastSegment === team.id.toLowerCase() ||
      aliases.includes(lastSegment)
    ) {
      return team;
    }
  }

  return null;
}

/**
 * Detects the active WordPress base path for the Our People page (e.g. "/our-people" or "/subdir/our-people").
 * Falls back to "/our-people" when rendered on another route.
 */
export function getOurPeopleBasePath(pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/our-people'): string {
  const cleanPath = (pathname || '/our-people').split('?')[0].split('#')[0];

  const match = cleanPath.match(/^(.*\/our-people)(?:\/.*)?$/i);
  if (match && match[1]) {
    return match[1].replace(/\/+$/, '');
  }

  const ourTeamMatch = cleanPath.match(/^(.*\/our-team)(?:\/.*)?$/i);
  if (ourTeamMatch && ourTeamMatch[1]) {
    return ourTeamMatch[1].replace(/\/+$/, '');
  }

  return '/our-people';
}

/**
 * Resolves the active subteam from pathname, query string (?team= / ?subteam=), or hash (#subteam).
 * Supports clean WordPress URLs like:
 *   - https://domain.com/our-people/learning-team
 *   - https://domain.com/our-people/learning-team/
 *   - https://domain.com/our-people/?team=learning-team
 *   - https://domain.com/our-people/#learning-team
 */
export function resolveTeamFromLocation(
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  hash: string = typeof window !== 'undefined' ? window.location.hash : ''
): TeamInfo | null {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];

  // 1. Primary: Clean subteam path under /our-people/<subteam> (or /our-team/<subteam>)
  const pathMatch = cleanPath.match(/\/(?:our-people|our-team|our-teams)\/([^/]+)\/?$/i);
  if (pathMatch && pathMatch[1]) {
    const matched = resolveTeamBySegment(pathMatch[1]);
    if (matched) return matched;
  }

  // 2. Query string fallback: ?team=<subteam> or ?subteam=<subteam>
  if (search) {
    try {
      const params = new URLSearchParams(search);
      const queryTeam = params.get('team') || params.get('subteam');
      if (queryTeam) {
        const matched = resolveTeamBySegment(queryTeam);
        if (matched) return matched;
      }
    } catch {
      // Ignore malformed search params
    }
  }

  // 3. Hash fallback: #<subteam> or #/our-people/<subteam>
  if (hash) {
    const cleanedHash = hash.replace(/^#\/?/, '').trim();
    if (cleanedHash) {
      const matched = resolveTeamBySegment(cleanedHash);
      if (matched) return matched;
    }
  }

  return null;
}

/**
 * Builds the canonical clean URL for a subteam under the active WordPress /our-people base path.
 */
export function buildSubteamUrl(
  teamOrSlug: string | TeamInfo,
  currentPathname: string = typeof window !== 'undefined' ? window.location.pathname : '/our-people'
): string {
  const basePath = getOurPeopleBasePath(currentPathname);
  const team = typeof teamOrSlug === 'string' ? resolveTeamBySegment(teamOrSlug) : teamOrSlug;

  if (team) {
    const segment = getCanonicalSubteamSegment(team);
    return `${basePath}/${segment}/`;
  }

  const fallbackSegment = cleanSegment(typeof teamOrSlug === 'string' ? teamOrSlug : '').split('/').filter(Boolean).pop();
  return fallbackSegment ? `${basePath}/${fallbackSegment}/` : `${basePath}/`;
}

/**
 * Navigates to a subteam page using clean History API URLs (e.g. /our-people/learning-team/)
 * without breaking WordPress reloads or leaving stray hash characters.
 */
export function navigateToSubteam(teamOrSlug: string | TeamInfo): void {
  if (typeof window === 'undefined') return;
  const targetUrl = buildSubteamUrl(teamOrSlug, window.location.pathname);
  window.history.pushState({ cgSubteam: targetUrl }, '', targetUrl);
  window.dispatchEvent(new Event('popstate'));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/**
 * Navigates back to the main Our People index page (/our-people/).
 */
export function navigateToOurPeopleIndex(): void {
  if (typeof window === 'undefined') return;
  const basePath = getOurPeopleBasePath(window.location.pathname);
  const targetUrl = `${basePath}/`;
  window.history.pushState({ cgSubteam: null }, '', targetUrl);
  window.dispatchEvent(new Event('popstate'));
  window.scrollTo({ top: 0, behavior: 'instant' });
}
