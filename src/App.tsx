import { useEffect, useState } from 'react'
import Landing from './components/Landing'
import Conta from './components/Conta'
import { useSession } from './lib/useSession'
import { useSyncProgresso } from './lib/syncProgresso'
import { reenviarLeadsPendentes } from './lib/supabase'
import Radar from './components/Radar'
import Plano from './components/Plano'
import Estudar from './components/Estudar'
import Curso from './components/Curso'
import { atualizadoEm } from './data/editais'

type Aba = 'radar' | 'plano' | 'estudar' | 'curso'

const ABAS: Array<{ id: Aba; rotulo: string; descricao: string }> = [
  { id: 'radar', rotulo: '📡 Radar', descricao: 'Editais de PM, PP e GCM no RN, PB, PE e CE' },
  { id: 'plano', rotulo: '🗓️ Plano', descricao: 'Plano GCM Natal — 2h/dia, do zero' },
  { id: 'estudar', rotulo: '📚 Estudar', descricao: 'Resumos e questões das 8 matérias da base' },
  { id: 'curso', rotulo: '🚀 Curso', descricao: 'Planejamento do curso preparatório' },
]

export default function App() {
  const [naApp, setNaApp] = useState(location.hash.startsWith('#/app'))
  useEffect(() => {
    const f = () => setNaApp(location.hash.startsWith('#/app'))
    window.addEventListener('hashchange', f)
    reenviarLeadsPendentes()
    return () => window.removeEventListener('hashchange', f)
  }, [])
  if (!naApp)
    return (
      <div className="app">
        <Landing />
      </div>
    )
  return <Painel />
}

function Painel() {
  const { session } = useSession()
  useSyncProgresso(session)
  const [aba, setAba] = useState<Aba>('radar')
  const abaAtual = ABAS.find((a) => a.id === aba)!

  return (
    <div className="app">
      <header className="topo">
        <div>
          <h1>Radar de Concursos Policiais</h1>
          <p className="subtitulo">
            PM · Polícia Penal · GCM — RN, PB, PE e CE · com plano de estudos e base do
            curso
          </p>
        </div>
        <Conta session={session} />
        <a className="versao" href="#/">← Página do curso</a>
        <span className="versao">v0.1 · verificado em {atualizadoEm}</span>
      </header>

      <nav className="abas" aria-label="Seções">
        {ABAS.map((a) => (
          <button
            key={a.id}
            className={aba === a.id ? 'aba ativa' : 'aba'}
            onClick={() => setAba(a.id)}
          >
            {a.rotulo}
          </button>
        ))}
      </nav>

      <p className="descricao-aba">{abaAtual.descricao}</p>

      <main>
        {aba === 'radar' && <Radar />}
        {aba === 'plano' && <Plano />}
        {aba === 'estudar' && <Estudar />}
        {aba === 'curso' && <Curso />}
      </main>

      <footer className="rodape">
        <p>
          Dados verificados em {atualizadoEm}. Editais mudam — atualize o conteúdo em{' '}
          <code>src/data/editais.ts</code>, o plano em <code>src/data/plano.ts</code> e
          as matérias em <code>src/data/estudar.ts</code>.
        </p>
        <p>
          As questões não têm gabarito neste projeto de propósito: a correção é feita
          no chat com o Robson.
        </p>
      </footer>
    </div>
  )
}
