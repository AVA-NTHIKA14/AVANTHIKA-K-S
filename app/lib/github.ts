export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionGraphData {
  username: string;
  totalLabel: string;
  weeks: ContributionDay[][];
  source: "live" | "fallback";
}

function buildFallbackWeeks(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  const baseDate = new Date("2025-12-07T00:00:00Z");
  const pattern = [0, 1, 2, 0, 3, 2, 1, 0, 0, 2, 4, 3, 1, 0, 1, 2, 3, 2, 1, 0, 2, 3, 1, 0];

  for (let w = 0; w < 52; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const idx = (w * 7 + d) % pattern.length;
      const level = pattern[idx] as 0 | 1 | 2 | 3 | 4;
      const date = new Date(baseDate.getTime() + (w * 7 + d) * 86400000)
        .toISOString()
        .slice(0, 10);
      week.push({ date, count: level * 2, level });
    }
    weeks.push(week);
  }
  return weeks;
}

let cachedLiveSnapshot: GitHubContributionGraphData | null = null;

export async function fetchGitHubContributions(
  username: string
): Promise<GitHubContributionGraphData> {
  try {
    const response = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: { "User-Agent": "avanthika-portfolio-build" },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const html = await response.text();
    const cellRegex =
      /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
    const days: ContributionDay[] = [];
    let match: RegExpExecArray | null;

    while ((match = cellRegex.exec(html)) !== null) {
      const level = Number(match[2]) as 0 | 1 | 2 | 3 | 4;
      days.push({
        date: match[1],
        count: level,
        level,
      });
    }

    if (days.length < 70) {
      throw new Error("Insufficient contribution cells parsed");
    }

    days.sort((a, b) => a.date.localeCompare(b.date));
    const recentDays = days.slice(-52 * 7);
    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < recentDays.length; i += 7) {
      weeks.push(recentDays.slice(i, i + 7));
    }

    const headingMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const totalLabel = headingMatch
      ? `${headingMatch[1]} contributions in the last year`
      : `GitHub activity for @${username}`;

    const liveData: GitHubContributionGraphData = {
      username,
      totalLabel,
      weeks,
      source: "live",
    };
    cachedLiveSnapshot = liveData;
    return liveData;
  } catch {
    if (cachedLiveSnapshot) {
      return {
        ...cachedLiveSnapshot,
        source: "fallback",
      };
    }
    return {
      username,
      totalLabel: `GitHub profile @${username} (offline snapshot)`,
      weeks: buildFallbackWeeks(),
      source: "fallback",
    };
  }
}
