import { ChefSection } from './components/ChefSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { IngredientsSection } from './components/IngredientsSection'
import { TodaysCraft } from './components/TodaysCraft'

function App() {
  return (
    <div className="min-h-screen bg-[#f7f7f3]">
      <Header />
      <main>
        <Hero />
        <TodaysCraft />
        <ChefSection />
        <IngredientsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
