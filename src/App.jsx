
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [games, setGames] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('backlogBudGames')) || []
    } catch {
      return []
    }
  })

  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [editingGameId, setEditingGameId] = useState(null)

  const [newGame, setNewGame] = useState({
    title: '',
    genres: [],
    platform: '',
    status: 'backlog',
    rating: '',
  })

  const statusPlants = {
    backlog: '🌰',
    playing: '🌱',
    completed: '🌸',
    dropped: '🍂',
  }

  const statusLabels = {
    backlog: 'Backlog',
    playing: 'Playing',
    completed: 'Completed',
    dropped: 'Dropped',
  }

  const genreOptions = [
    'Action',
    'Adventure',
    'RPG',
    'Simulation',
    'Horror',
    'Puzzle',
    'Strategy',
    'Platformer',
    'Sports',
    'Visual Novel',
    'Shooter',
    'Other',
  ]

  // Save games whenever the collection changes
  useEffect(() => {
    localStorage.setItem('backlogBudGames', JSON.stringify(games))
  }, [games])

  const handleChange = (event) => {
    const { name, value } = event.target

    setNewGame((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleGenreToggle = (genre) => {
    setNewGame((previous) => ({
      ...previous,
      genres: previous.genres.includes(genre)
        ? previous.genres.filter((item) => item !== genre)
        : [...previous.genres, genre],
    }))
  }

  const resetForm = () => {
    setNewGame({
      title: '',
      genres: [],
      platform: '',
      status: 'backlog',
      rating: '',
    })

    setEditingGameId(null)
    setShowForm(false)
  }

  // Add a new game OR update an existing game
  const handleSubmit = (event) => {
    event.preventDefault()

    if (!newGame.title.trim()) {
      alert('Please enter a game title.')
      return
    }

    if (
      newGame.rating !== '' &&
      (Number(newGame.rating) < 1 || Number(newGame.rating) > 10)
    ) {
      alert('Rating must be between 1 and 10.')
      return
    }

    const gameData = {
      ...newGame,
      title: newGame.title.trim(),
      rating: newGame.rating === '' ? '' : Number(newGame.rating),
    }

    if (editingGameId !== null) {
      // Update the existing game instead of creating a new one
      setGames((previous) =>
        previous.map((game) =>
          game.id === editingGameId
            ? { ...game, ...gameData }
            : game
        )
      )
    } else {
      // Create a new game
      setGames((previous) => [
        ...previous,
        {
          ...gameData,
          id: Date.now(),
        },
      ])
    }

    resetForm()
  }

  const handleEdit = (game) => {
    setNewGame({
      title: game.title,
      genres: game.genres || [],
      platform: game.platform || '',
      status: game.status,
      rating: game.rating ?? '',
    })

    setEditingGameId(game.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this game?')) {
      setGames((previous) => previous.filter((game) => game.id !== id))
    }
  }

  const filteredGames = games.filter((game) => {
    const matchesFilter =
      filter === 'all' || game.status === filter

    const matchesSearch = game.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const totalGames = games.length
  const playingGames = games.filter(
    (game) => game.status === 'playing'
  ).length
  const completedGames = games.filter(
    (game) => game.status === 'completed'
  ).length
  const droppedGames = games.filter(
    (game) => game.status === 'dropped'
  ).length

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🌿</span>
          <h2>Backlog Bud</h2>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            My Garden
          </button>

          <button
            className={`nav-item ${filter === 'backlog' ? 'active' : ''}`}
            onClick={() => setFilter('backlog')}
          >
            Backlog
          </button>

          <button
            className={`nav-item ${filter === 'playing' ? 'active' : ''}`}
            onClick={() => setFilter('playing')}
          >
            Currently Playing
          </button>

          <button
            className={`nav-item ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>

          <button
            className={`nav-item ${filter === 'dropped' ? 'active' : ''}`}
            onClick={() => setFilter('dropped')}
          >
            Dormant
          </button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>My Garden</h1>
            <p>Keep track of your gaming journey.</p>
          </div>

          <button
            className="add-game-btn"
            onClick={() => {
              setEditingGameId(null)
              setNewGame({
                title: '',
                genres: [],
                platform: '',
                status: 'backlog',
                rating: '',
              })
              setShowForm(true)
            }}
          >
            + Add Game
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Games</h3>
            <p>{totalGames}</p>
          </div>

          <div className="stat-card">
            <h3>Growing</h3>
            <p>{playingGames}</p>
          </div>

          <div className="stat-card">
            <h3>Bloomed</h3>
            <p>{completedGames}</p>
          </div>

          <div className="stat-card">
            <h3>Dormant</h3>
            <p>{droppedGames}</p>
          </div>
        </section>

        <section className="garden-section">
          <div className="garden-header">
            <h2>
              {filter === 'all'
                ? 'All Games'
                : statusLabels[filter]}
            </h2>

            <input
              type="text"
              className="search-input"
              placeholder="Search games..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          {filteredGames.length === 0 ? (
            <div className="empty-state">
              <p>
                {searchTerm
                  ? 'No games found matching your search.'
                  : 'Your garden is empty. Add a game to get started!'}
              </p>
            </div>
          ) : (
            <div className="game-grid">
              {filteredGames.map((game) => (
                <div className="game-card" key={game.id}>
                  <div className="game-plant">
                    {statusPlants[game.status]}
                  </div>

                  <div className="game-details">
                    <h3>{game.title}</h3>

                    <div className="genre-tags">
                      {game.genres && game.genres.length > 0 ? (
                        game.genres.map((genre) => (
                          <span
                            className="genre-tag"
                            key={genre}
                          >
                            {genre}
                          </span>
                        ))
                      ) : (
                        <span className="no-genre">
                          No genre
                        </span>
                      )}
                    </div>

                    <p className="game-platform">
                      {game.platform || 'No platform'}
                    </p>

                    <span
                      className={`status-tag ${game.status}`}
                    >
                      {statusLabels[game.status]}
                    </span>

                    {game.rating !== '' &&
                      game.rating !== null &&
                      game.rating !== undefined && (
                        <p className="game-rating">
                          Rating: {game.rating}/10
                        </p>
                      )}
                  </div>

                  <div className="game-actions">
                    <button
                      className="edit-game-btn"
                      onClick={() => handleEdit(game)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-game-btn"
                      onClick={() => handleDelete(game.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div
          className="modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              resetForm()
            }
          }}
        >
          <div className="game-modal">
            <div className="modal-header">
              <h2>
                {editingGameId !== null
                  ? 'Edit Game'
                  : 'Add New Game'}
              </h2>

              <button
                className="close-modal-btn"
                onClick={resetForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Game Title</label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="Enter game title"
                value={newGame.title}
                onChange={handleChange}
                required
              />

              <label>Genres</label>
              <div className="genre-selector">
                {genreOptions.map((genre) => (
                  <label
                    className={`genre-option ${
                      newGame.genres.includes(genre)
                        ? 'selected'
                        : ''
                    }`}
                    key={genre}
                  >
                    <input
                      type="checkbox"
                      checked={newGame.genres.includes(genre)}
                      onChange={() =>
                        handleGenreToggle(genre)
                      }
                    />
                    {genre}
                  </label>
                ))}
              </div>

              <label htmlFor="platform">Platform</label>
              <input
                id="platform"
                type="text"
                name="platform"
                placeholder="e.g. PC, PS5, Switch"
                value={newGame.platform}
                onChange={handleChange}
              />

              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={newGame.status}
                onChange={handleChange}
              >
                <option value="backlog">Backlog</option>
                <option value="playing">Playing</option>
                <option value="completed">Completed</option>
                <option value="dropped">Dropped</option>
              </select>

              <label htmlFor="rating">
                Rating (Optional, 1–10)
              </label>
              <input
                id="rating"
                type="number"
                name="rating"
                min="1"
                max="10"
                placeholder="Rate your game"
                value={newGame.rating}
                onChange={handleChange}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-game-btn"
                >
                  {editingGameId !== null
                    ? 'Save Changes'
                    : 'Add Game'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
