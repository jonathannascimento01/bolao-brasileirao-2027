export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");

  const token = process.env.FOOTBALL_DATA_API_KEY;
  if (!token) {
    return res.status(500).json({ error: "FOOTBALL_DATA_API_KEY não configurada na Vercel." });
  }

  const tipo = req.query?.tipo === "standings" ? "standings" : "matches";
  try {
    const response = await fetch(
      `https://api.football-data.org/v4/competitions/BSA/${tipo}`,
      { headers: { "X-Auth-Token": token } }
    );
    if (!response.ok) {
      return res.status(response.status).json({ error: `Erro API BSA (${response.status})` });
    }
    const data = await response.json();
    return res.status(200).json({
      atualizadoEm: new Date().toISOString(),
      tipo,
      dados: tipo === "standings" ? (data.standings || []) : (data.matches || [])
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}