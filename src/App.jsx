import './App.css'

import { useState } from 'react'
import nominees from './nominees-2026.json'

const categories = [
  ['Jogo do ano', 'game-of-the-year'],
  ['Melhor Narrativa', 'best-narrative'],
  ['Melhor Direção de Arte', 'best-art-direction'],
  ['Melhor Música', 'best-score-and-music'],
  ['Melhor Performance', 'best-performance'],
  ['Jogo Impactante', 'games-for-impact'],
  ['Melhor Ação/Aventura', 'best-action-adventure'],
  ['Melhor RPG', 'best-role-playing'],
  ['Melhor Adaptação', 'best-adaptation'],
  ['Menção Honrosa', 'best-independent-game'],
]

function App() {
  const [vote, setVote] = useState(null)
  const [name, setName] = useState('')
  const [choices, setChoices] = useState(() => categories.map(() => ''))
  const [currentStep, setCurrentStep] = useState(0)
  const [copied, setCopied] = useState(false)

  function choose(index, value) {
    setChoices((current) => current.map((choice, position) => position === index ? value : choice))
  }

  function submitVote(event) {
    event.preventDefault()
    const newVote = { name: name.trim(), choices: choices.map((choice) => choice.trim()) }
    if (!newVote.name || newVote.choices.some((choice) => !choice)) return
    setVote(newVote)
  }

  function goToNextStep() {
    const nameInput = document.querySelector('#voter')
    if (!nameInput.reportValidity()) return
    if (currentStep === 0) {
      setCurrentStep(1)
      return
    }
    const choiceInput = document.querySelector(`#choice-${currentStep - 1}`)
    if (!choiceInput.reportValidity()) return
    setCurrentStep((step) => Math.min(categories.length, step + 1))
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
              <label htmlFor="voter">Seu nome</label>
              <input id="voter" value={name} onChange={(event) => setName(event.target.value)} maxLength="100" placeholder="Digite seu nome" required />
            </div>
            {currentStep === 0 ? (
              <div className="step-actions">
                <button type="button" onClick={goToNextStep}>Começar votação</button>
              </div>
            ) : (
            <section className="category-section">
              <div className="category-heading">
                <div>
                  <p className="eyebrow">Categoria {currentStep} de {categories.length}</p>
                  <h2>{categories[currentStep - 1][0]}</h2>
                </div>
                <span className="step-count">{String(currentStep).padStart(2, '0')}</span>
              </div>
              <p className="muted">Escolha um indicado do The Game Awards 2026 ou digite outra opção.</p>
              <div className="carousel">
                <div className="card category-card">
                  <label htmlFor={`choice-${currentStep - 1}`}>Seu voto</label>
                  <input id={`choice-${currentStep - 1}`} value={choices[currentStep - 1]} onChange={(event) => choose(currentStep - 1, event.target.value)} placeholder="Digite ou selecione sua escolha" required />
                  <div className="nominee-grid">
                    {nominees[categories[currentStep - 1][1]].map(({ title, art, subtitle }) => {
                      const value = categories[currentStep - 1][1] === 'best-performance' && subtitle ? `${title} — ${subtitle}` : title
                      return (
                        <button className="nominee" type="button" aria-pressed={choices[currentStep - 1] === value} onClick={() => choose(currentStep - 1, value)} key={title}>
                          <img src={`${import.meta.env.BASE_URL}${art}`} alt="" loading="lazy" decoding="async" />
                          <span>{title}</span>
                          {subtitle && <small>{subtitle}</small>}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
              <div className="carousel-actions">
                <button type="button" className="secondary-button" onClick={() => setCurrentStep((step) => Math.max(0, step - 1))}>Anterior</button>
                {currentStep < categories.length ? (
                  <button type="button" onClick={goToNextStep}>Próxima categoria</button>
                ) : (
                  <button type="submit">Registrar meu voto</button>
                )}
              </div>
            </section>
            )}
            <p className="muted">Você pode voltar e alterar qualquer escolha antes de registrar. Depois do envio, não será possível votar novamente neste navegador.</p>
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
