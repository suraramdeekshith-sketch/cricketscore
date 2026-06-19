export default function ScoreBoard({
  runs,
  wickets,
  overs,
  balls,
}) {
  const displayOvers = `${overs}.${balls}`;

  return (
    <div className="card scorecard" style ={{ alignItems: "center", justifyContent: "center",textAlign: "center", width: "100%", 
     }}>
      <h2 style ={{ alignItems: "center", justifyContent: "center",textAlign: "center" }}>Score Board</h2>

      <h3>
        {runs}/{wickets<11 ? wickets : "All Out"}
      </h3>

      <p>Overs: {displayOvers}</p>
      <p>Balls this over: {balls}</p>
    </div>
  );
}
