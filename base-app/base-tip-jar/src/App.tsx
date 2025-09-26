import './App.css'
import { WalletHeader } from './components/WalletHeader'
import { TipCard } from './components/TipCard'
import { Leaderboard } from './components/Leaderboard'

function App() {
  return (
    <div className="min-h-screen animated-gradient flex flex-col items-center px-4 md:px-8 py-6 md:py-10">
      <div className="w-full max-w-3xl">
        <WalletHeader />
      </div>
      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <div className="w-full max-w-xl container mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-6 fade-in">
            <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-fuchsia-300 to-teal-200">
              💙 Base Tip Jar
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/90 bg-clip-text text-transparent bg-gradient-to-r from-purple-100 via-cyan-100 to-teal-100">
              Support creators with USDC tips on Base
            </p>
          </header>
          <div className="pop-in space-y-6 md:space-y-8">
            <TipCard />
            <Leaderboard />
          </div>
        </div>
      </main>
      <footer className="w-full py-6 text-center text-white/80 text-sm">
        Built with OnchainKit, wagmi, and TailwindCSS
      </footer>
    </div>
  )
}

export default App
