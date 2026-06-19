export default function MatchSummary({
  runs,
  wickets,
  overs,
  balls,
}) {

  const displayOvers = `${overs}.${balls}`;
  const runRate =
    overs > 0 || balls > 0 ? (runs / (overs + balls / 6)).toFixed(2) : 0;

  return (
    <div className="card match-summary" style={{ justifyContent: "center", textAlign: "center", fontSize: "3.5rem", border: "2px solid #333", height: 550, width: "1000px", marginLeft: "250px", padding: 10, borderRadius:"30px", backgroundColor: "line" }}>
      <h2>Match Summary</h2>
      <div style={{ fontSize: "600%", lineHeight: 3.5 }}>

      <p>Total Runs: {runs}</p>

      <p>Wickets: {wickets}</p>

      <p>Overs: {displayOvers}</p>

      <p>Run Rate: {runRate}</p>
      </div>
    </div>
  );
}
