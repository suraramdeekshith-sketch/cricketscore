export default function ControlPanel({ addRuns, recordWicket, addBall }) {
  return (
    <div className="card control-panel" style={{ alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: "1.8rem", display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>

      <h2 style={{color:"white"}}>Match Controls</h2>
      <div style={{ display: "flex", flexDirection: "row", gap: 10, flexWrap: "wrap", justifyContent: "center", width: "100%" }}>

        <button onClick={() => addRuns?.(1)} style={{ height: "48px", width: "140px" }}>1 Run</button>
        <button onClick={() => addRuns?.(2)} style={{ height: "48px", width: "140px" }}>2 Runs</button>
        <button onClick={() => addRuns?.(3)} style={{ height: "48px", width: "140px" }}>3 Runs</button>
        <button onClick={() => addRuns?.(4)} style={{ height: "48px", width: "140px" }}>Four</button>
        <button onClick={() => addRuns?.(6)} style={{ height: "48px", width: "140px" }}>Six</button>
        <button onClick={() => recordWicket?.()} style={{ height: "48px", width: "140px" }}>Wicket</button>
      </div>

    </div>
  );
}
