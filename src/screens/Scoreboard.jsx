function Scoreboard({ scores, onWelcome, onPlay }) {
  return (
    <div className="scoreboard">
      <h2>SCOREBOARD</h2>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Date</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((entry, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{entry.name}</td>
              <td>{entry.date}</td>
              <td>{entry.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="scoreboard-actions">
        <button onClick={onWelcome}>To Welcome Screen</button>
        <button onClick={onPlay}>PLAY!</button>
      </div>
    </div>
  )
}

export default Scoreboard
