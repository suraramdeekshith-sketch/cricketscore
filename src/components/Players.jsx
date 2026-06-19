import "./Players.css";

export default function Players({ players = [], currentIndex = -1 }) {
  return (
    <div className="players-container">
      <h2>👥 Players Scorecard</h2>

      <div className="players-grid">
        {players.length === 0 ? (
          <div className="empty-state">No players loaded yet.</div>
        ) : (
          players.map((player, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <div
                className={`player-card ${isCurrent ? "current" : ""}`}
                key={player.id ?? idx}
              >
                <h3>
                  {player.name}
                  {player.isOut ? " (Out)" : isCurrent ? " — On Strike" : ""}
                </h3>

                <p>
                  <strong>Team:</strong> {player.team}
                </p>

                <p>
                  <strong>Role:</strong> {player.role}
                </p>

                <p>
                  <strong>Matches:</strong> {player.matches ?? "—"}
                </p>

                <p>
                  <strong>Career Runs:</strong> {player.careerRuns ?? 0}
                </p>

                <p>
                  <strong>Match Runs:</strong> {player.matchRuns ?? 0}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
