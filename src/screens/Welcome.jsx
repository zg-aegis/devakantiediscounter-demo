import { useState } from 'react'

function Welcome({ playerName, setPlayerName, onPlay }) {
  const [editing, setEditing] = useState(false)

  return (
    <div className="welcome">
      <p>
        Hello{' '}
        {editing ? (
          <input
            autoFocus
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={e => e.key === 'Enter' && setEditing(false)}
          />
        ) : (
          <span
            className="player-name"
            onClick={() => setEditing(true)}
            title="Click to edit"
          >
            {playerName || 'click to set your name'}
          </span>
        )}
      </p>
      <p className="name-hint">Name: {playerName}</p>
      <button onClick={onPlay} disabled={!playerName.trim()}>
        PLAY!
      </button>
    </div>
  )
}

export default Welcome
