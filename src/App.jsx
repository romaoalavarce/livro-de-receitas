
import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import CartaoReceita from './components/CartaoReceita.jsx'
import Carregando from './components/Carregando.jsx'
import CampoBusca from './components/CampoBusca.jsx'
import ListaVazia from './components/ListaVazia.jsx'
import MensagemErro from './components/MensagemErro.jsx'
import { useEffect, useState } from 'react'

function App() {
  const [receitas, setReceitas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [busca, setBusca] = useState('')
  const [favoritas, setFavoritas] = useState([])

  useEffect(() => {
    async function carregarReceitas() {
      try {
        const resposta = await fetch('https://dummyjson.com/recipes')

        if (!resposta.ok) {
          throw new Error('Falha ao carregar receitas')
        }

        const dados = await resposta.json()
        setReceitas(dados.recipes)

      } catch (erro) {
        setErro(true)

      } finally {
        setCarregando(false)
      }
    }

    carregarReceitas()
  }, [])

  function alternarFavorita(id) {
    setFavoritas((atuais) => {
      if (atuais.includes(id)) {
        return atuais.filter((favoritaId) => favoritaId !== id)
      } else {
        return [...atuais, id]
      }
    })
  }

  const visiveis = receitas.filter((receita) =>
    receita.name.toLowerCase().includes(busca.toLowerCase())
  )

  let conteudo

  if (carregando) {
    conteudo = <Carregando />
  } else if (erro) {
    conteudo = <MensagemErro />
  } else if (visiveis.length === 0) {
    conteudo = <ListaVazia busca={busca} />
  } else {
    conteudo = (
      <div className="grade">
        {visiveis.map((receita) => (
          <CartaoReceita
            key={receita.id}
            nome={receita.name}
            foto={receita.image}
            cozinha={receita.cuisine}
            minutos={receita.prepTimeMinutes + receita.cookTimeMinutes}
            dificuldade={receita.difficulty}
            porcoes={receita.servings}
            nota={receita.rating}
            favorita={favoritas.includes(receita.id)}
            aoFavoritar={() => alternarFavorita(receita.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <Cabecalho totalFavoritas={favoritas.length} />

      <main className="conteudo">
        <CampoBusca valor={busca} aoMudar={setBusca} />
        {conteudo}
      </main>

      <Rodape autor="Matheus Romão" />
    </>
  )
}

export default App
