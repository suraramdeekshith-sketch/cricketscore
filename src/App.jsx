import { useEffect, useState } from "react";
import "./App.css";
import Players from "./components/Players";
import ScoreBoard from "./components/ScoreBoard";
import ControlPanel from "./components/ControlPanel";
import MatchSummary from "./components/MatchSummary";
import playersApi from "./services/playersApi";

export default function App() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [totalBalls, setTotalBalls] = useState(0);
  const [players, setPlayers] = useState([]);
  const [current, setCurrent] = useState(0);
  const [nonStriker, setNonStriker] = useState(1);

  const overs = Math.floor(totalBalls / 6);
  const balls = totalBalls % 6;

  // Load players once
  useEffect(() => {
    let mounted = true;
    playersApi.fetchPlayers("YOUR_API_KEY").then((list) => {
      if (!mounted) return;
      // ensure each player has runs/isOut fields
      const normalized = (list || []).map((p, i) => ({
        id: p.id ?? p.player_id ?? i,
        name:
          p.name ||
          p.fullName ||
          p.player_name ||
          p.person?.name ||
          `Player ${i + 1}`,
        team:
          p.team ||
          p.country ||
          p.teamName ||
          p.country_name ||
          "—",
        role:
          p.role ||
          p.position ||
          p.playerRole ||
          p.type ||
          "—",
        matches:
          p.matches ??
          p.games ??
          p.matchesPlayed ??
          p.appearances ??
          "—",
        careerRuns:
          p.runs ??
          p.runs_scored ??
          p.totalRuns ??
          p.careerRuns ??
          0,
        matchRuns: p.matchRuns ?? 0,
        isOut: p.isOut ?? p.out ?? false,
      }));
      setPlayers(normalized);
      setCurrent(0);
      setNonStriker(normalized.length > 1 ? 1 : -1);
    });
    return () => {
      mounted = false;
    };
  }, []);

  function addBall() {
    if (wickets >= 10) return;
    setTotalBalls((b) => b + 1);
  }

  function addRuns(amount) {
    if (wickets >= 10) return;
    setRuns((r) => r + amount);
    addBall();
    setPlayers((prev) => {
      if (!prev || prev.length === 0 || current < 0) return prev;
      return prev.map((p, i) =>
        i === current ? { ...p, matchRuns: (p.matchRuns ?? 0) + amount } : p
      );
    });

    if (amount % 2 !== 0 && nonStriker >= 0) {
      setCurrent(nonStriker);
      setNonStriker(current);
    }
  }

  function recordWicket() {
    if (wickets >= 10) return;
    setWickets((w) => Math.min(w + 1, 10));
    addBall();
    setPlayers((prev) => {
      if (!prev || prev.length === 0 || current < 0) return prev;
      const updated = prev.map((p, i) =>
        i === current ? { ...p, isOut: true } : p
      );

      const nextStriker = nonStriker >= 0 && !updated[nonStriker]?.isOut ? nonStriker : -1;
      let nextNonStriker = -1;
      for (let i = 0; i < updated.length; i++) {
        if (i !== nextStriker && !updated[i].isOut) {
          nextNonStriker = i;
          break;
        }
      }

      if (nextStriker !== -1) {
        setCurrent(nextStriker);
        setNonStriker(nextNonStriker);
      }
      return updated;
    });
  }

  const activePlayersData = players.reduce((acc, player, index) => {
    if (index === current || index === nonStriker || player.isOut) {
      acc.push({ player, index });
    }
    return acc;
  }, []);

  const visiblePlayers = activePlayersData.map((item) => item.player);
  const visibleCurrentIndex = activePlayersData.findIndex((item) => item.index === current);

  return (
    <>
      <div className="outer-container" style={{ fontSize: "2.2rem", background: "linear-gradient(to bottom, #3658eda7, rgb(255, 165, 165) 0)" }}>

        <h1 style={{ marginTop: 12, textAlign: "center" }}>🏏Cricket Score Tracker</h1>

        <div className="center-layout" style={{ fontSize: "2.5rem", border: "2px solid #333", padding: 20, borderRadius: 8 }}>
          <ScoreBoard runs={runs} wickets={wickets} overs={overs} balls={balls} />

          <ControlPanel
            addRuns={addRuns}
            recordWicket={recordWicket}
            addBall={addBall}
          />
        </div>

        <Players players={visiblePlayers} currentIndex={visibleCurrentIndex} />
      </div>
      <div>
        <MatchSummary runs={runs} wickets={wickets} overs={overs} balls={balls} />
      </div>
    </>
  );
}