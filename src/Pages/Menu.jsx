
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SeasonalArrangements from '../Components/Seasonal_Arrangement'
import Services from '../Components/Services'
import CallToArms from '../Components/CallToArms'
import flowers from '../assets/flowers.png'
import FloralAlt from '../assets/FloralAlt.png'
import nativePlants from '../assets/nativePlants.png'
import '../Styles/App.css'
import '../Styles/Navbar.css'
import { getProducts } from '../services/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const ServicesData = [
  {
    name: "FLORAL INSTALLATIONS",
    description: "We create clean, contemporary designs that elevate any environment, from intimate gatherings to grand events.",
    image: FloralAlt
  },
  {
    name: "NATIVE PLANT ARRANGEMENTS",  
   description: "Our selection of locally sourced flora brings natural resilience and effortless elegance to your home.",
    image: nativePlants
  },
  {
    name: "CUSTOM FLORAL CONCEPTS",
    description: "Your vision, our blooms. We build arrangements that are both personal and exquisitely simple.",
    image: flowers
  }
];
function Menu() {
  const { addToCart } = useCart()
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  function handleAddToCart(product) {
    if (authLoading) return
    if (!user) {
      navigate('/login')
      return
    }

    addToCart(product)
  }

  useEffect(() => {
    let isCurrent = true

    async function loadProducts() {
      try {
        const { data, error: productsError } = await getProducts()
        if (!isCurrent) return

        if (productsError) {
          console.error('Could not load products:', productsError)
          setError('Could not load products. Try again later.')
          return
        }

        setProducts(data ?? [])
      } catch (loadError) {
        if (!isCurrent) return
        console.error('Could not load products:', loadError)
        setError('Could not load products. Try again later.')
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    loadProducts()
    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <div className="menu">
      <div className="menu-header">
        <h1 className="heading1">GALLERY</h1>
      </div>

      <div className="seasonal-section">
        <div className="category-header">
          <h3 className="paragraph1">SEASONAL ARRANGEMENTS</h3>
        </div>

        <div className="seasonal-arrangements">
          {loading && <p role="status">Loading products…</p>}
          {!loading && error && <p role="alert">{error}</p>}
          {!loading && !error && products.map((product) => (
            <SeasonalArrangements
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image_url}
              stock={product.stock}
              authLoading={authLoading}
              canAddToCart={Boolean(user)}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </div>
      </div>
    <hr></hr>
      <div className="services-section">
        <div className="category-header">
          <h3 className="heading3">SERVICES</h3>
        </div>
        <div className="services">
          {ServicesData.map((service, index) => (
            <Services
              key={index}
              name={service.name}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
        </div>
      <div className="call-to-action">
        <CallToArms />
      </div>

    </div>
  )
}

export default Menu