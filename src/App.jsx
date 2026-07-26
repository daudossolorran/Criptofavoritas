import CoinList from "./components/CoinList"

function App() {

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Painel de criptomoedas
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Busque moedas e acompanhe suas favoritas.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <CoinList />
      </main>
    </div>
  )
}

export default App
