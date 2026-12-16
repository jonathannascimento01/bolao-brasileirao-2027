const TEAM_SHORT_NAMES = {
  "Manchester United": "Man. Und",
  "Manchester United FC": "Man. Und",
};

export function formatTeamName(teamName) {
  if (!teamName) return "";
  return TEAM_SHORT_NAMES[teamName.trim()] || teamName;
}
