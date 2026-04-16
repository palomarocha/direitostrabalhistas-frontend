import { useState, useEffect } from 'react'
import './App.css'

const API = "https://direitostrabalhistas-backend.onrender.com"

function App() {
  const [pagina, setPagina] = useState('home')
  const [relatos, setRelatos] = useState([])
  const [nome, setNome] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    fetch(`${API}/relatos`)
      .then(res => res.json())
      .then(data => setRelatos(data))
  }, [])

  const enviar = async () => {
    if (!nome || !mensagem) return

    const res = await fetch(`${API}/relatos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, mensagem })
    })

    const novo = await res.json()

    setRelatos([novo, ...relatos])
    setNome('')
    setMensagem('')
    setPagina('relatos')
  }

  return (
    <div className="container">

      <nav className="nav">
        <h1>Direitos Trabalhistas - ODS 8</h1>
        <div>
          <button onClick={() => setPagina('home')}>Início</button>
          <button onClick={() => setPagina('relatos')}>Relatos</button>
        </div>
      </nav>

      {pagina === 'home' && (
        <>
          <section className="hero">
            <div className="overlay">
              <h2>Direitos Trabalhistas</h2>
              <p>Informação é o primeiro passo contra a exploração</p>
            </div>
          </section>

          <section className="info-grid">
            <div className="info-text">
              <h2>Por que isso importa?</h2>
              <p>
                Milhões de trabalhadores enfrentam situações injustas todos os dias.
                Conhecer seus direitos é essencial para evitar abusos e garantir dignidade.
              </p>
            </div>
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216" />
          </section>

          <section className="cards">
            <div className="card">
              <h3>Salário digno</h3>
              <p>Pagamento justo é um direito básico.</p>
            </div>
            <div className="card">
              <h3>Jornada limitada</h3>
              <p>Trabalhar demais prejudica sua saúde.</p>
            </div>
            <div className="card">
              <h3>Segurança</h3>
              <p>Seu ambiente deve ser seguro.</p>
            </div>
          </section>

          <section className="info-grid">
            <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df" />
            <div className="info-text">
              <h2>Trabalho digno</h2>
              <p>
                O ODS 8 promove crescimento econômico sustentável com respeito aos direitos humanos.
              </p>
            </div>
          </section>

          <section className="cards">
            <div className="card">
              <h3>Carteira assinada</h3>
              <p>Garante benefícios e segurança.</p>
            </div>
            <div className="card">
              <h3>Férias</h3>
              <p>Descanso é um direito essencial.</p>
            </div>
            <div className="card">
              <h3>13º salário</h3>
              <p>Ajuda na estabilidade financeira.</p>
            </div>
          </section>

          <section className="highlight">
            <h2>Você merece respeito</h2>
            <p>Nenhum trabalhador deve ser explorado. Informação transforma realidades.</p>
          </section>

          <section className="cards">
            <div className="card">
              <h3>Igualdade</h3>
              <p>Sem discriminação no trabalho.</p>
            </div>
            <div className="card">
              <h3>Saúde</h3>
              <p>Ambientes adequados evitam doenças.</p>
            </div>
            <div className="card">
              <h3>Respeito</h3>
              <p>Dignidade sempre.</p>
            </div>
          </section>

          <section className="form">
            <h2>Compartilhe sua experiência</h2>

            <div className="form-container">
              <input
                placeholder="Seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />

              <textarea
                placeholder="Conte seu relato"
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
              />

              <button onClick={enviar}>Enviar</button>
            </div>
          </section>

          <footer className="footer">
            <p>Desenvolvido por <span>Paloma Rocha</span></p>
            <div className="icons">
              <a href="https://github.com/palomarocha" target="_blank">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" />
              </a>
              <a href="https://www.linkedin.com/in/paloma-rocha-amaral-02239031a/" target="_blank">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" />
              </a>
            </div>
          </footer>
        </>
      )}

      {pagina === 'relatos' && (
        <section className="relatos">
          <h2>Relatos</h2>

          {relatos.length === 0 && <p>Nenhum relato ainda</p>}

          {relatos.map((r) => (
            <div key={r.id} className="card relato-card">
              <h3>{r.nome}</h3>
              <p>{r.mensagem}</p>
            </div>
          ))}
        </section>
      )}

    </div>
  )
}

export default App