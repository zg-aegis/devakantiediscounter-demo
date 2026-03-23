import { useState } from 'react'
import Welcome from './screens/Welcome'
import Play from './screens/Play'
import Scoreboard from './screens/Scoreboard'
import './App.css'

function App() {
  const [screen, setScreen] = useState('welcome')
  const [playerName, setPlayerName] = useState('')
  const [scores, setScores] = useState([
    { name: 'Jennifer', score: 6, date: '2021-01-05' },
    { name: 'Sjors', score: 4, date: '2021-01-04' },
    { name: 'Jennifer', score: 3, date: '2021-01-05' },
  ])

  function handleGameOver(score) {
    const newEntry = {
      name: playerName,
      score,
      date: new Date().toISOString().split('T')[0],
    }
    setScores(prev =>
      [...prev, newEntry].sort((a, b) => b.score - a.score)
    )
    setScreen('scoreboard')
  }

  return (
    <div className="app">
      <h1 className="app-title">Click the Fox! Game</h1>
      {screen === 'welcome' && (
        <Welcome
          playerName={playerName}
          setPlayerName={setPlayerName}
          onPlay={() => setScreen('play')}
        />
      )}
      {screen === 'play' && (
        <Play onGameOver={handleGameOver} />
      )}
      {screen === 'scoreboard' && (
        <Scoreboard
          scores={scores}
          onWelcome={() => setScreen('welcome')}
          onPlay={() => setScreen('play')}
        />
      )}
    </div>
  )
}

export default App
