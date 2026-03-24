import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import PopularDishes from './components/PopularDishes'
import BookTable from './components/BookTable'
import Chef from './components/Chef'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <PopularDishes />
      <BookTable />
      <Chef />
      <Reviews />
      <Gallery />
      <Footer />
    </div>
  )
}

export default App