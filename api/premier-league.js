export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");

  const token = process.env.FOOTBALL_DATA_API_KEY;
  if (!token) {
    return res.status(500).json({
      error: "Variável FOOTBALL_DATA_API_KEY não configurada na Vercel."
    });
  }

  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/PL/matches",
      {
        headers: { "X-Auth-Token": token }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Erro na API football-data.org (${response.status})`
      });
    }

    const data = await response.json();
    return res.status(200).json({
      atualizadoEm: new Date().toISOString(),
      matches: data.matches || []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
