import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { categories, formatPrice, products } from './menu'
import './styles.css'

const photos = {
  Rolls: 'rolls.webp',
  Handrolls: 'handrolls.webp',
  Ceviches: 'ceviche.webp',
  Promociones: 'rolls.webp',
  Bebidas: 'bebidas.webp',
}

const featured = [
  ['Rolls', 'Rolls de la casa', 'Combinaciones de palta, camarón crujiente y salsas cítricas.'],
  ['Ceviches', 'Ceviches frescos', 'Pescados y mariscos con limón, cilantro y un toque de ají.'],
  ['Handrolls', 'Handrolls', 'Bocados envueltos en nori, con pollo crujiente o camarón.'],
]

const asset = (name) => `${import.meta.env.BASE_URL}${name}`

function BagIcon() {
  return (
    <svg width="19" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 8h14l1 13H4L5 8Z M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Nori & Lima, inicio"><span className="brand-mark" aria-hidden="true">◒</span>Nori <i>&amp;</i> Lima</a>
}

function App() {
  const [category, setCategory] = useState(categories[0])
  const [cart, setCart] = useState({})
  const [orderComplete, setOrderComplete] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const dialog = useRef(null)

  const cartItems = products.filter(({ id }) => cart[id])
  const count = cartItems.reduce((sum, { id }) => sum + cart[id], 0)
  const total = cartItems.reduce((sum, { id, price }) => sum + cart[id] * price, 0)

  function changeQuantity(product, amount) {
    setCart((current) => {
      const quantity = (current[product.id] || 0) + amount
      if (quantity > 0) return { ...current, [product.id]: quantity }
      const next = { ...current }
      delete next[product.id]
      return next
    })
    if (amount > 0) setAnnouncement(`${product.name} agregado al carrito.`)
  }

  function openCart() {
    setOrderComplete(false)
    dialog.current.showModal()
  }

  function finishOrder() {
    setCart({})
    setOrderComplete(true)
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Navegación principal">
            <a href="#carta">Carta</a>
            <a href="#concepto">Concepto</a>
          </nav>
          <button className="bag-button" type="button" onClick={openCart} aria-label={`Abrir carrito, ${count} productos`}>
            <BagIcon /><span className="bag-label">Carrito</span><span className="count">{count}</span>
          </button>
        </div>
      </header>

      <main id="contenido" tabIndex="-1">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Cocina japonesa contemporánea</p>
              <h1 id="hero-title">Del mar<br />a la <em>mesa.</em></h1>
              <p>Rolls, ceviches y handrolls con texturas crujientes, cítricos frescos y un toque de picante.</p>
              <a className="button button-primary" href="#carta">Explorar la carta <span aria-hidden="true">↗</span></a>
            </div>
            <figure className="hero-photo">
              <img src={asset(photos.Rolls)} alt="Rolls de salmón y palta servidos sobre cerámica oscura" width="627" height="627" fetchPriority="high" />
              <figcaption>Rolls de la casa</figcaption>
            </figure>
          </div>
        </section>

        <section id="concepto" className="container concept" aria-labelledby="concept-title">
          <div className="section-heading">
            <div><p className="eyebrow">El concepto</p><h2 id="concept-title">Tres formas de probarlo.</h2></div>
            <p>Nori &amp; Lima es una marca ficticia creada para un proyecto de diseño web gastronómico.</p>
          </div>
          <div className="feature-grid">
            {featured.map(([key, name, description]) => (
              <a className="feature" key={key} href="#carta" onClick={() => setCategory(key)}>
                <img src={asset(photos[key])} alt="" width="627" height="627" loading="lazy" decoding="async" />
                <div><h3>{name}</h3><p>{description}</p></div>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section id="carta" className="menu" aria-labelledby="menu-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Carta interactiva</p><h2 id="menu-title">Arma tu pedido.</h2></div>
              <p>Elige una categoría y prueba el carrito. Los precios y el pedido son de demostración.</p>
            </div>
            <div className="filters" role="group" aria-label="Categorías de la carta">
              {categories.map((item) => (
                <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
            <div className="menu-grid">
              {products.filter((product) => product.category === category).map((product) => (
                <article className="product" key={product.id}>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-actions">
                    <strong>{formatPrice(product.price)}</strong>
                    <button type="button" className="button button-outline" onClick={() => changeQuantity(product, 1)} aria-label={`Agregar ${product.name}`}>Agregar <span aria-hidden="true">+</span></button>
                  </div>
                </article>
              ))}
            </div>
            <p className="sr-only" role="status">{announcement}</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner"><Brand /><p>Proyecto de portafolio · Diseño web gastronómico</p><a href="#inicio">Volver arriba ↑</a></div>
      </footer>

      <dialog ref={dialog} className="cart" aria-labelledby="cart-title" onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left) dialog.current.close()
        }
      }}>
        <div className="cart-header">
          <h2 id="cart-title">Tu pedido</h2>
          <button type="button" className="close-button" onClick={() => dialog.current.close()} aria-label="Cerrar carrito">×</button>
        </div>
        <div className="cart-body">
          {orderComplete ? (
            <p role="status">Pedido de prueba completado. No se envió ningún pedido ni se realizó un cobro.</p>
          ) : cartItems.length ? (
            <ul className="cart-items">
              {cartItems.map((product) => (
                <li key={product.id}>
                  <h3>{product.name}</h3><strong>{formatPrice(product.price * cart[product.id])}</strong>
                  <div className="quantity">
                    <button type="button" onClick={() => changeQuantity(product, -1)} aria-label={`Quitar una unidad de ${product.name}`}>−</button>
                    <span>{cart[product.id]}</span>
                    <button type="button" onClick={() => changeQuantity(product, 1)} aria-label={`Agregar una unidad de ${product.name}`}>+</button>
                  </div>
                  <button type="button" className="remove" onClick={() => changeQuantity(product, -cart[product.id])} aria-label={`Eliminar ${product.name} del carrito`}>Eliminar</button>
                </li>
              ))}
            </ul>
          ) : <p>Tu carrito está vacío. Explora la carta y agrega tus favoritos.</p>}
        </div>
        <div className="cart-footer">
          {count > 0 ? (
            <>
              <p className="cart-total"><span>Total</span><strong>{formatPrice(total)}</strong></p>
              <button type="button" className="button button-primary" onClick={finishOrder}>Confirmar pedido de prueba</button>
            </>
          ) : <button type="button" className="button button-outline" onClick={() => dialog.current.close()}>Cerrar</button>}
        </div>
      </dialog>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
