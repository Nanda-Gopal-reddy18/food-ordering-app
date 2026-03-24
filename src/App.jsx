import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PopularDishes from './components/PopularDishes.jsx'
import BookTable from './components/BookTable.jsx'
import Chef from './components/Chef.jsx'
import Reviews from './components/Reviews.jsx'
import Gallery from './components/Gallery.jsx'
import Footer from './components/Footer.jsx'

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