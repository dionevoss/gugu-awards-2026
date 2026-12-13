import { useState } from 'react'
import './App.css'

const categories = [
  'Jogo do ano',
  'Melhor Narrativa',
  'Melhor Direção de Arte',
  'Melhor Música',
  'Melhor Performance',
  'Jogo Impactante',
  'Melhor Ação/Aventura',
  'Melhor RPG',
  'Melhor Adaptação',
  'Menção Honrosa',
  'Pior Jogo do Ano',
]

const categoryDescriptions = {
  'Jogo do ano': 'O jogo que mais se destacou no geral e foi sua experiência favorita.',
  'Melhor Narrativa': 'A história, os personagens e a forma como o jogo conta sua narrativa.',
  'Melhor Direção de Arte': 'O visual, o design, os cenários e a identidade artística do jogo.',
  'Melhor Música': 'A trilha sonora e as músicas que mais marcaram sua experiência.',
  'Melhor Performance': 'A atuação ou interpretação mais marcante de um personagem.',
  'Jogo Impactante': 'O jogo que mais provocou reflexão, emoção ou deixou uma marca em você.',
  'Melhor Ação/Aventura': 'O jogo com a melhor combinação de exploração, ação e aventura.',
  'Melhor RPG': 'O RPG com a melhor evolução de personagem, mundo, escolhas ou sistemas.',
  'Melhor Adaptação': 'A melhor adaptação de um jogo para filme, série, animação ou outra mídia.',
  'Menção Honrosa': 'Um jogo especial que merece ser lembrado, mesmo fora das outras categorias.',
  'Pior Jogo do Ano': 'O jogo que mais decepcionou, irritou ou ficou abaixo das expectativas em 2026.',
}

function App() {
  const [vote, setVote] = useState(null)
  const [name, setName] = useState('')
  const [choices, setChoices] = useState(() => categories.map(() => ''))
  const [copied, setCopied] = useState(false)

  function updateChoice(index, value) {
    setChoices((current) => current.map((choice, position) => position === index ? value : choice))
  }

  function submitVote(event) {
    event.preventDefault()
    const newVote = { name: name.trim(), choices: choices.map((choice) => choice.trim()) }
    if (!newVote.name || newVote.choices.some((choice) => !choice)) return
    setVote(newVote)
  }

  function summary() {
    return [
      '**🎮 Us Gugu Awards 2026 🎮**',
      `**Voto de:** ${vote.name}`,
      '',
      ...categories.map((category, index) => `**${category}:** ${vote.choices[index]}`),
      '',
      '_Votação individual — jogos de qualquer ano jogados em 2026._',
    ].join('\n')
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
              <label htmlFor="voter">Seu nome</label>
              <input id="voter" value={name} onChange={(event) => setName(event.target.value)} maxLength="100" placeholder="Digite seu nome" required />
            </div>
            <section className="category-section">
              <h2>Categorias</h2>
              <p className="muted">Digite qualquer jogo, de qualquer ano, em cada categoria.</p>
              <div className="choices-grid">
                {categories.map((category, index) => (
                  <div className="card" key={category}>
                    <label htmlFor={`choice-${index}`}>{category}</label>
                    <p className="category-description">{categoryDescriptions[category]}</p>
                    <input id={`choice-${index}`} value={choices[index]} onChange={(event) => updateChoice(index, event.target.value)} placeholder="Digite sua escolha" required />
                  </div>
                ))}
              </div>
            </section>
            <button type="submit">Registrar meu voto</button>
          </form>
        ) : (
          <section className="card receipt">
            <h2>Voto registrado, {vote.name}!</h2>
            <p className="muted">Copie o texto abaixo e cole direto no Discord.</p>
            <textarea value={summary()} readOnly />
            <button type="button" onClick={copyVote}>{copied ? 'Voto copiado!' : 'Copiar meu voto'}</button>
          </section>
        )}
      </main>
      <footer className="easter-egg">zoka, esse layout é pra você</footer>
    </>
  )
}

export default App
