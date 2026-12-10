import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { whatsappNumber } from './config'
import './styles.css'

const ASSET_BASE = import.meta.env.BASE_URL
const LOGO_SRC = `${ASSET_BASE}sushi-mark.svg`

const Icon = ({ children, size = 20, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const ShoppingBag = ({ size = 20, className = '' }) => <Icon size={size} className={className}><path d="M6 8h12l-1 13H7L6 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></Icon>
const Menu = ({ size = 20 }) => <Icon size={size}><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></Icon>
const X = ({ size = 20 }) => <Icon size={size}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Icon>
const Plus = ({ size = 16 }) => <Icon size={size}><path d="M12 5v14" /><path d="M5 12h14" /></Icon>
const Minus = ({ size = 16 }) => <Icon size={size}><path d="M5 12h14" /></Icon>
const Trash2 = ({ size = 18 }) => <Icon size={size}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></Icon>


const products = [
  {
    id: 'roll-acevichado',
    category: 'Rolls',
    name: 'Roll Acevichado',
    description: 'Queso crema, palta, camarón y salsa acevichada.',
    price: 6900,
  },
  {
    id: 'tori-coreano',
    category: 'Rolls',
    name: 'Tori Coreano',
    description: 'Pollo crispy, queso crema, cebollín, salsa coreana y sésamo.',
    price: 7500,
  },
  {
    id: 'ebi-furai-roll',
    category: 'Rolls',
    name: 'Ebi Furai Roll',
    description: 'Camarón apanado, palta y queso crema.',
    price: 6800,
  },
  {
    id: 'avocado-roll',
    category: 'Rolls',
    name: 'Avocado Roll',
    description: 'Envuelto en palta, relleno de pollo, queso crema y cebollín.',
    price: 6500,
  },
  {
    id: 'handroll-pollo',
    category: 'Handrolls',
    name: 'Handroll Pollo',
    description: 'Pollo, queso crema y cebollín.',
    price: 3500,
  },
  {
    id: 'handroll-camaron',
    category: 'Handrolls',
    name: 'Handroll Camarón',
    description: 'Camarón, queso crema y palta.',
    price: 3900,
  },
  {
    id: 'ceviche-mixto',
    category: 'Ceviches',
    name: 'Ceviche Mixto',
    description: 'Pescado, camarón, cebolla morada, cilantro y limón.',
    price: 8900,
  },
  {
    id: 'ceviche-de-la-casa',
    category: 'Ceviches',
    name: 'Ceviche de la Casa',
    description: 'Preparación especial de la casa.',
    price: 9500,
  },
  {
    id: 'promo-30',
    category: 'Promociones',
    name: 'Promo 30 piezas',
    description: 'Variedad de rolls seleccionados.',
    price: 18990,
  },
  {
    id: 'promo-50',
    category: 'Promociones',
    name: 'Promo 50 piezas',
    description: 'Ideal para compartir.',
    price: 29990,
  },
  {
    id: 'bebida-lata',
    category: 'Bebidas',
    name: 'Bebida lata',
    description: 'Bebida individual helada.',
    price: 1500,
  },
  {
    id: 'agua-mineral',
    category: 'Bebidas',
    name: 'Agua mineral',
    description: 'Agua mineral con o sin gas.',
    price: 1200,
  },
]

const productImage = ({ id }) => `${ASSET_BASE}menu/${id}.webp`

const categories = ['Rolls', 'Handrolls', 'Ceviches', 'Promociones', 'Bebidas']
const priceFormatter = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })
const formatPrice = (value) => priceFormatter.format(value)
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView()

function Header({ cartCount, onCartOpen }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuToggle = useRef(null)
  const navItems = [
    { label: 'Carta', action: () => scrollToId('carta') },
    { label: 'Sobre la carta', action: () => scrollToId('sobre-la-carta') },
  ]

  const handleNav = (action) => {
    action()
    if (isOpen) menuToggle.current.focus()
    setIsOpen(false)
  }

  return (
    <header onKeyDown={(event) => {
      if (event.key === 'Escape' && isOpen) {
        event.stopPropagation()
        setIsOpen(false)
        menuToggle.current.focus()
      }
    }} className="site-header fixed inset-x-0 top-0 z-50 border-b border-rice/10 bg-header/90 backdrop-blur-xl">
      <nav aria-label="Navegación principal" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button className="flex items-center gap-3" onClick={() => scrollToId('inicio')} aria-label="Ir al inicio">
          <img src={LOGO_SRC} width="64" height="64" alt="" className="h-16 w-16 rounded-thumbnail border border-rice/20 bg-rice object-contain object-center p-0.5 sm:h-16 sm:w-16" />
          <div className="text-left leading-none">
            <span className="block text-lg font-bold tracking-[0.16em] text-rice">CARTA</span>
            <span className="block text-xs font-bold tracking-[0.32em] text-brand-red">SUSHI</span>
          </div>
        </button>

        <div className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <button key={item.label} onClick={() => handleNav(item.action)} className="rounded-control px-5 py-2 text-sm font-bold uppercase tracking-[0.16em] text-rice/80 transition hover:bg-rice/10 hover:text-rice">
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={onCartOpen} className="relative rounded-control bg-brand-red px-4 py-3 text-rice transition hover:-translate-y-0.5 hover:bg-brand-hover" aria-label={`Abrir carrito, ${cartCount} productos`}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-rice text-xs font-black text-brand-red">{cartCount}</span>}
          </button>
          <button ref={menuToggle} className="rounded-control border border-rice/15 p-3 text-rice md:hidden" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls="menu-movil" aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div id="menu-movil" hidden={!isOpen} className="border-t border-rice/10 bg-graphite px-4 pb-4 md:hidden">
          {navItems.map((item) => (
            <button key={item.label} onClick={() => handleNav(item.action)} className="mt-2 block w-full rounded-thumbnail bg-rice/5 px-4 py-3 text-left text-sm font-bold uppercase tracking-[0.16em] text-rice">
              {item.label}
            </button>
          ))}
        </div>
    </header>
  )
}

function HeroBanner() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-graphite pt-24 text-rice">
      <div className="diagonal-stripe absolute inset-y-0 left-0 w-4/5 lg:w-3/5" aria-hidden="true" />
      <div className="hero-layout relative mx-auto grid max-w-7xl items-center gap-2 px-4 pb-10 sm:gap-5 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10 lg:px-8 lg:py-9">
        <img
          src={`${ASSET_BASE}hero-sushi.webp`}
          srcSet={`${ASSET_BASE}hero-sushi-640.webp 640w, ${ASSET_BASE}hero-sushi.webp 1280w`}
          sizes="(min-width: 1280px) 687px, (min-width: 1024px) 57vw, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
          alt="Rolls de salmón, palta y queso crema en un plato negro de cerámica"
          width="1280"
          height="960"
          fetchPriority="high"
          className="hero-photo mx-auto h-auto w-full"
        />
        <div className="hero-copy min-w-0 text-left">
          <h1 id="hero-title" className="font-display text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
            Roll especial <span className="block text-brand-highlight">de autor</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-rice/85">
            Sushi, ceviche y sabores frescos para compartir.
          </p>
          <div className="hero-actions mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button onClick={() => scrollToId('carta')} className="rounded-control bg-rice px-6 py-3 text-sm font-bold text-graphite transition hover:bg-wash">
              Ver carta
            </button>
            <p className="font-display text-base font-semibold text-rice">
              Desde {formatPrice(products[0].price)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, quantity = 0, onAdd, onDecrease }) {
  return (
    <article className="product-card group overflow-hidden border-b border-line transition duration-300 hover:-translate-y-1">
      <div className="product-media h-52 overflow-hidden">
        <img src={productImage(product)} alt="" width="362" height="362" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
      </div>
      <div className="product-content p-5">
        <div className="product-heading flex items-start justify-between gap-4">
          <h4 className="font-display text-xl font-semibold text-graphite">{product.name}</h4>
          <p className="shrink-0 font-display text-lg font-bold text-brand-red">{formatPrice(product.price)}</p>
        </div>
        <p className="product-description mt-2 min-h-12 text-sm leading-6 text-muted">{product.description}</p>
        <div className="product-actions mt-5 flex items-center justify-between gap-3">
          {quantity > 0 ? (
            <div className="quantity-controls flex items-center rounded-control bg-subtle p-1">
              <button onClick={() => onDecrease(product.id)} className="grid h-10 w-10 place-items-center rounded-control border border-line bg-rice text-graphite" aria-label={`Disminuir ${product.name}`}><Minus size={17} /></button>
              <span className="w-10 text-center text-sm font-black text-graphite">{quantity}</span>
              <button onClick={() => onAdd(product)} className="grid h-10 w-10 place-items-center rounded-control border-2 border-brand-red bg-graphite text-rice transition hover:bg-charcoal" aria-label={`Aumentar ${product.name}`}><Plus size={17} /></button>
            </div>
          ) : (
            <span className="text-xs font-black uppercase tracking-[0.2em] text-quiet">Listo para pedir</span>
          )}
          <button onClick={() => onAdd(product)} aria-label={`Agregar ${product.name}`} className="rounded-control bg-brand-red px-5 py-3 text-sm font-black uppercase tracking-[0.14em] text-rice transition hover:bg-brand-hover">
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}

function MenuSection({ cart, onAdd, onDecrease }) {
  return (
    <section id="carta" aria-labelledby="menu-title" className="bg-canvas px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="menu-heading mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="menu-title" className="font-display text-4xl font-semibold text-graphite sm:text-5xl">Sabores directos al carrito</h2>
          <p className="max-w-md text-muted">Elige rolls, handrolls, ceviches, promociones y bebidas. Agrega tus favoritos al carrito y revisa tu pedido.</p>
        </div>

        <div className="menu-categories space-y-14">
          {categories.map((category) => (
            <div key={category}>
              <div className="category-heading mb-6 flex items-center gap-4">
                <h3 className="font-display text-2xl font-semibold text-graphite">{category}</h3>
                <div className="h-px flex-1 bg-gradient-to-r from-brand-red/60 to-transparent" />
              </div>
              <div className="product-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.filter((product) => product.category === category).map((product) => (
                  <ProductCard key={product.id} product={product} quantity={cart[product.id]?.quantity} onAdd={onAdd} onDecrease={onDecrease} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CartDrawer({ isOpen, cartItems, subtotal, onClose, onAdd, onDecrease, onRemove }) {
  const drawer = useRef(null)
  const total = subtotal

  useEffect(() => {
    const dialog = drawer.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const whatsappLink = useMemo(() => {
    if (!whatsappNumber) return null
    const detail = cartItems
      .map(({ product, quantity }) => `${quantity}x ${product.name} - Unitario: ${formatPrice(product.price)} - Subtotal: ${formatPrice(product.price * quantity)}`)
      .join('\n')
    const message = `Hola, quiero hacer el siguiente pedido:\n\n${detail}\n\nTotal: ${formatPrice(total)}`

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  }, [cartItems, total])

  return (
    <dialog ref={drawer} className="cart-dialog" aria-labelledby="cart-title" onClose={onClose}>
      <div className="cart-overlay absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity" onClick={onClose} aria-hidden="true" />
      <aside className="cart-panel absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-rice transition-transform duration-300">
        <div className="cart-header flex items-center justify-between border-b border-line p-5">
          <h2 id="cart-title" className="font-display text-2xl font-semibold text-graphite">Carrito</h2>
          <button onClick={onClose} autoFocus className="rounded-control bg-subtle p-3 text-graphite" aria-label="Cerrar carrito"><X size={20} /></button>
        </div>

        <div className="cart-items flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="cart-empty grid h-full place-items-center border border-dashed border-line-strong p-8 text-center">
              <div>
                <ShoppingBag className="mx-auto text-brand-red" size={42} />
                <p className="mt-4 font-display text-xl font-semibold text-graphite">Tu carrito está vacío</p>
                <p className="mt-2 text-sm text-quiet">Agrega productos de la carta para armar tu pedido.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="cart-item border-b border-line p-4">
                  <div className="cart-item-details flex gap-4">
                    <img src={productImage(product)} alt="" width="362" height="362" loading="lazy" decoding="async" className="h-20 w-20 rounded-thumbnail object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between gap-3">
                        <h3 className="font-display font-semibold text-graphite">{product.name}</h3>
                        <button onClick={() => onRemove(product.id)} className="text-quiet transition hover:text-brand-red" aria-label={`Eliminar ${product.name}`}><Trash2 size={18} /></button>
                      </div>
                      <p className="mt-1 text-sm text-quiet">Unitario: {formatPrice(product.price)}</p>
                      <p className="mt-1 text-sm font-black text-brand-red">Total producto: {formatPrice(product.price * quantity)}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-quiet">Cantidad</span>
                    <div className="quantity-controls flex items-center rounded-control bg-subtle p-1">
                      <button onClick={() => onDecrease(product.id)} className="grid h-11 w-11 place-items-center rounded-control border border-line bg-rice text-graphite" aria-label={`Disminuir ${product.name}`}><Minus size={18} /></button>
                      <span className="w-10 text-center text-sm font-black text-graphite">{quantity}</span>
                      <button onClick={() => onAdd(product)} className="grid h-11 w-11 place-items-center rounded-control border-2 border-brand-red bg-graphite text-rice transition hover:bg-charcoal" aria-label={`Aumentar ${product.name}`}><Plus size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-summary border-t border-line bg-rice p-5">
          <div className="cart-totals space-y-2 rounded-thumbnail bg-subtle p-4">
            <div className="flex justify-between text-sm font-bold text-muted"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between font-display text-xl font-bold text-graphite"><span>Total final</span><span>{formatPrice(total)}</span></div>
          </div>
          {cartItems.length > 0 && (whatsappLink ? (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full rounded-control bg-brand-red px-6 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-rice transition hover:-translate-y-0.5 hover:bg-brand-hover">
              Finalizar pedido
            </a>
          ) : (
            <button type="button" disabled aria-describedby="whatsapp-status" className="mt-4 block w-full cursor-not-allowed rounded-control bg-brand-red px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-rice opacity-60">
              Finalizar pedido
            </button>
          ))}
          {!whatsappLink && <p id="whatsapp-status" className="mt-3 text-center text-xs text-muted">El envío por WhatsApp estará disponible cuando se configure un número de contacto.</p>}
        </div>
      </aside>
    </dialog>
  )
}

function AboutMenu() {
  return (
    <section id="sobre-la-carta" tabIndex={-1} className="bg-rice px-4 py-20 sm:px-6 lg:px-8">
      <div className="about-content relative mx-auto min-h-[360px] max-w-7xl overflow-hidden bg-wash p-8 sm:p-10">
        <div className="absolute inset-0 about-stripe" />
        <div className="absolute bottom-8 right-8 h-48 w-48 rounded-full bg-brand-red/15" />
        <div className="relative max-w-lg">
          <h2 className="font-display text-4xl font-semibold leading-tight text-graphite">Sabores frescos para compartir.</h2>
          <p className="mt-5 text-muted">Rolls, handrolls y ceviches con salsas cítricas y texturas crujientes.</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer bg-ink px-4 py-10 text-rice sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={LOGO_SRC} width="56" height="56" alt="" className="h-14 w-14 rounded-thumbnail bg-rice object-contain object-center p-0.5" />
          <p className="text-sm text-rice/60">Carta gastronómica</p>
        </div>
        <a href="#inicio" className="rounded-control bg-rice/10 px-3 py-2 text-sm font-black transition hover:bg-brand-red">Volver al inicio</a>
      </div>
    </footer>
  )
}

function FloatingCartButton({ cartCount, onCartOpen }) {
  return (
    <button
      onClick={onCartOpen}
      className="floating-cart shadow-edge fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-control border border-rice/20 bg-brand-red px-5 py-4 text-rice transition hover:-translate-y-1 hover:bg-brand-hover sm:bottom-7 sm:right-7 sm:px-6"
      aria-label={`Abrir carrito, ${cartCount} productos`}
    >
      <span className="floating-cart-icon grid h-12 w-12 place-items-center rounded-full bg-graphite text-rice">
        <ShoppingBag size={26} />
      </span>
      <span className="floating-cart-label flex flex-col items-start leading-none">
        <span className="text-base font-black uppercase tracking-[0.12em] text-rice">Carrito</span>
        <span className="mt-1 text-xs font-bold text-rice/85">{cartCount > 0 ? `${cartCount} producto${cartCount === 1 ? '' : 's'}` : 'Ver pedido'}</span>
      </span>
      {cartCount > 0 && <span className="floating-cart-count absolute -right-2 -top-2 grid h-8 min-w-8 place-items-center rounded-full border-2 border-brand-red bg-rice px-2 text-sm font-black text-brand-red">{cartCount}</span>}
    </button>
  )
}

function App() {
  const [cart, setCart] = useState({})
  const [isCartOpen, setIsCartOpen] = useState(false)
  const hasAutoOpenedCart = useRef(false)

  const cartItems = useMemo(() => Object.values(cart), [cart])
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0)

  const addToCart = (product) => {
    setCart((current) => ({
      ...current,
      [product.id]: { product, quantity: (current[product.id]?.quantity || 0) + 1 },
    }))
  }

  const decreaseQuantity = (productId) => {
    setCart((current) => {
      const item = current[productId]
      if (!item) return current
      if (item.quantity === 1) {
        const { [productId]: _removed, ...rest } = current
        return rest
      }
      return { ...current, [productId]: { ...item, quantity: item.quantity - 1 } }
    })
  }

  const removeFromCart = (productId) => {
    setCart((current) => {
      const { [productId]: _removed, ...rest } = current
      return rest
    })
  }

  const addProductAndOpenCart = (product) => {
    addToCart(product)

    if (!hasAutoOpenedCart.current) {
      setIsCartOpen(true)
      hasAutoOpenedCart.current = true
    }
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="mobile-page contents">
        <Header cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
        <main id="contenido" tabIndex={-1}>
          <HeroBanner />
          <MenuSection cart={cart} onAdd={addProductAndOpenCart} onDecrease={decreaseQuantity} />
          <AboutMenu />
        </main>
        <Footer />
      </div>
      <FloatingCartButton cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} cartItems={cartItems} subtotal={subtotal} onClose={() => setIsCartOpen(false)} onAdd={addToCart} onDecrease={decreaseQuantity} onRemove={removeFromCart} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
