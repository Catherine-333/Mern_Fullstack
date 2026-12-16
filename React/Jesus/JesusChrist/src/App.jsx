import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TopicsOverview from './components/TopicsOverview'
import JesusSection from './components/JesusSection'
import HeavenSection from './components/HeavenSection'
import JohnDeathSection from './components/JohnDeathSection'
import ReadingGuideSection from './components/ReadingGuideSection'
import VerseVaultSection from './components/VerseVaultSection'
import GallerySection from './components/GallerySection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TopicsOverview />
        <JesusSection />
        <HeavenSection />
        <JohnDeathSection />
        <ReadingGuideSection />
        <VerseVaultSection />
        <GallerySection />
      </main>
      <Footer />
    </>
  )
}

export default App
