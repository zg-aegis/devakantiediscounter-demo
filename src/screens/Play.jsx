import { useState, useEffect, useCallback } from "react";

const GRID_SIZE = 9;

async function fetchFox() {
  const res = await fetch("https://randomfox.ca/floof/");
  const data = await res.json();
  return { url: data.image, type: "fox" };
}

async function fetchDog() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();
  return { url: data.message, type: "dog" };
}

async function fetchCat() {
  const res = await fetch("https://api.thecatapi.com/v1/images/search");
  const data = await res.json();
  return { url: data[0].url, type: "cat" };
}

async function fetchGrid() {
  const fetchers = [];
  for (let i = 0; i < GRID_SIZE; i++) {
    const r = Math.random();
    if (r < 0.33) fetchers.push(fetchFox());
    else if (r < 0.66) fetchers.push(fetchDog());
    else fetchers.push(fetchCat());
  }
  return Promise.all(fetchers);
}

function Play({ onGameOver, duration = 30 }) {
  const [images, setImages] = useState([]);
  const [nextImages, setNextImages] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [loading, setLoading] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);

  const loadNextBatch = useCallback(async () => {
    const grid = await fetchGrid();
    return grid;
  }, []);

  useEffect(() => {
    async function init() {
      const [first, second] = await Promise.all([
        loadNextBatch(),
        loadNextBatch(),
      ]);
      setImages(first);
      setNextImages(second);
      setLoading(false);
      setGameStarted(true);
    }
    init();
  }, [loadNextBatch]);

  useEffect(() => {
    if (!gameStarted) return;
    if (timeLeft <= 0) {
      onGameOver(score);
      return;
    }
    const t = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, gameStarted, score, onGameOver]);

  function handleClick(img) {
    if (timeLeft <= 0) return;
    if (img.type === "fox") setScore((s) => s + 1);
    else setScore((s) => s - 1);

    setImages(nextImages);
    loadNextBatch().then(setNextImages);
  }

  if (loading) {
    return <p>Loading images...</p>;
  }

  return (
    <div className="play">
      <div className="play-header">
        <span>Score: {score}</span>
        <span>Time left: {timeLeft}s</span>
      </div>
      <div className="grid">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.url}
            alt={img.type}
            onClick={() => handleClick(img)}
            className="grid-img"
          />
        ))}
      </div>
    </div>
  );
}

export default Play;
