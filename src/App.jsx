import './App.css'

import { useState } from 'react'

const categories = [
  ['Jogo do ano', ['Clair Obscur: Expedition 33', 'ASTRO BOT', 'Baldur’s Gate 3', 'Elden Ring', 'It Takes Two']],
  ['Melhor Narrativa', ['Clair Obscur: Expedition 33', 'Metaphor: ReFantazio', 'Alan Wake 2', 'God of War Ragnarök', 'Disco Elysium']],
  ['Melhor Direção de Arte', ['Clair Obscur: Expedition 33', 'Metaphor: ReFantazio', 'Alan Wake 2', 'Elden Ring', 'Cuphead']],
  ['Melhor Música', ['Clair Obscur: Expedition 33', 'Final Fantasy VII Rebirth', 'Final Fantasy XVI', 'God of War Ragnarök', 'NieR: Automata']],
  ['Melhor Performance', ['Jennifer English — Clair Obscur: Expedition 33', 'Melina Juergens — Senua’s Saga: Hellblade II', 'Neil Newbon — Baldur’s Gate 3', 'Christopher Judge — God of War Ragnarök']],
  ['Jogo Impactante', ['South of Midnight', 'Neva', 'Tchia', 'As Dusk Falls', 'Life Is Strange: True Colors']],
  ['Melhor Ação/Aventura', ['Hollow Knight: Silksong', 'ASTRO BOT', 'The Legend of Zelda: Tears of the Kingdom', 'God of War Ragnarök', 'Metroid Dread']],
  ['Melhor RPG', ['Clair Obscur: Expedition 33', 'Metaphor: ReFantazio', 'Baldur’s Gate 3', 'Elden Ring', 'Tales of Arise']],
  ['Melhor Adaptação', ['The Last of Us (série)', 'Fallout', 'Arcane', 'Cyberpunk: Edgerunners', 'The Super Mario Bros. Movie']],
  ['Menção Honrosa', ['Balatro', 'Hades', 'Stray', 'Celeste', 'Hi-Fi Rush']],
]

const storageKey = 'us-gugu-awards-2026-vote'

function App() {
  const [vote, setVote] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || null
    } catch {
      return null
    }
  })
  const [name, setName] = useState('')
  const [choices, setChoices] = useState(() => categories.map(() => ''))
  const [copied, setCopied] = useState(false)

  function submitVote(event) {
    event.preventDefault()
    const newVote = { name: name.trim(), choices: choices.map((choice) => choice.trim()) }
    if (!newVote.name || newVote.choices.some((choice) => !choice)) return
    if (localStorage.getItem(storageKey)) {
      setVote(JSON.parse(localStorage.getItem(storageKey)))
      return
    }
    localStorage.setItem(storageKey, JSON.stringify(newVote))
    setVote(newVote)
  }

  function summary() {
    return ['Us Gugu Awards 2026', `Voto de ${vote.name}`, '', ...categories.map(([category], index) => `${category}: ${vote.choices[index]}`)].join('\n')
  }

  async function copyVote() {
    await navigator.clipboard.writeText(summary())
    setCopied(true)
  }

  return (
    <>
      <header>
        <div className="container">
          <span className="season">TEMPORADA 2026</span>
          <h1>Us Gugu<br /><span>Awards</span></h1>
          <p>Escolha um favorito por categoria. As escolhas são individuais e podem ser de qualquer ano, desde que você tenha jogado o game em 2026.</p>
        </div>
      </header>
      <main className="container">
        {!vote ? (
          <form onSubmit={submitVote}>
            <div className="card">
              <h2>Sua cédula</h2>
              <label htmlFor="voter">Seu nome</label>
              <input id="voter" value={name} onChange={(event) => setName(event.target.value)} maxLength="100" placeholder="Digite seu nome" required />
            </div>
            <section className="category-section">
              <h2>Categorias</h2>
              <p className="muted">Escolha uma sugestão ou digite outra opção.</p>
              <div className="grid">
                {categories.map(([category, suggestions], index) => (
                  <div className="card" key={category}>
                    <label htmlFor={`choice-${index}`}>{category}</label>
                    <input id={`choice-${index}`} list={`suggestions-${index}`} value={choices[index]} onChange={(event) => setChoices(choices.map((choice, choiceIndex) => choiceIndex === index ? event.target.value : choice))} placeholder="Digite sua escolha" required />
                    <datalist id={`suggestions-${index}`}>
                      {suggestions.map((suggestion) => <option value={suggestion} key={suggestion} />)}
                    </datalist>
                  </div>
                ))}
              </div>
            </section>
            <button type="submit">Registrar meu voto</button>
            <p className="muted">Um voto por navegador. Depois de registrado, não será possível votar novamente.</p>
          </form>
        ) : (
          <section className="card receipt">
            <h2>Voto registrado, {vote.name}!</h2>
            <p className="muted">Seu voto está salvo neste navegador. Copie o texto para enviar no grupo.</p>
            <textarea value={summary()} readOnly />
            <button type="button" onClick={copyVote}>{copied ? 'Voto copiado!' : 'Copiar meu voto'}</button>
          </section>
        )}
      </main>
    </>
  )
}

export default App
