// Simple players API helper: uses a real API when API key is provided,
// otherwise falls back to bundled mock data.
import mockPlayers from "../playersData";

const REAL_API_URL = "https://api.cricapi.com/v1/players";

export async function fetchPlayers(apiKey) {
  if (!apiKey || apiKey === "YOUR_API_KEY") {
    // return mock data with a tiny delay to simulate network
    await new Promise((r) => setTimeout(r, 300));
    return mockPlayers;
  }

  try {
    const url = `${REAL_API_URL}?apikey=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`API error: ${resp.status}`);
    const data = await resp.json();
    // try common locations for list
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.data)) return data.data;
    if (Array.isArray(data.players)) return data.players;
    if (Array.isArray(data.data?.players)) return data.data.players;
    return mockPlayers;
  } catch (error) {
    // Fallback to mock data on any failure.
    console.warn("Players API failed, falling back to mock data:", error);
    return mockPlayers;
  }
}

export default { fetchPlayers };
