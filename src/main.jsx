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
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tori-coreano',
    category: 'Rolls',
    name: 'Tori Coreano',
    description: 'Pollo crispy, queso crema, cebollín, salsa coreana y sésamo.',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ebi-furai-roll',
    category: 'Rolls',
    name: 'Ebi Furai Roll',
    description: 'Camarón apanado, palta y queso crema.',
    price: 6800,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'avocado-roll',
    category: 'Rolls',
    name: 'Avocado Roll',
    description: 'Envuelto en palta, relleno de pollo, queso crema y cebollín.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'handroll-pollo',
    category: 'Handrolls',
    name: 'Handroll Pollo',
    description: 'Pollo, queso crema y cebollín.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1607301406259-dfb186e15de8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'handroll-camaron',
    category: 'Handrolls',
    name: 'Handroll Camarón',
    description: 'Camarón, queso crema y palta.',
    price: 3900,
    image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ceviche-mixto',
    category: 'Ceviches',
    name: 'Ceviche Mixto',
    description: 'Pescado, camarón, cebolla morada, cilantro y limón.',
    price: 8900,
    image: `${ASSET_BASE}ceviche-mixto.svg`,
  },
  {
    id: 'ceviche-de-la-casa',
    category: 'Ceviches',
    name: 'Ceviche de la Casa',
    description: 'Preparación especial de la casa.',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-30',
    category: 'Promociones',
    name: 'Promo 30 piezas',
    description: 'Variedad de rolls seleccionados.',
    price: 18990,
    image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'promo-50',
    category: 'Promociones',
    name: 'Promo 50 piezas',
    description: 'Ideal para compartir.',
    price: 29990,
    image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bebida-lata',
    category: 'Bebidas',
    name: 'Bebida lata',
    description: 'Bebida individual helada.',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'agua-mineral',
    category: 'Bebidas',
    name: 'Agua mineral',
    description: 'Agua mineral con o sin gas.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80',
  },
]

const fallbackPhotos = {
  Rolls: 'rolls.webp',
  Handrolls: 'handrolls.webp',
  Ceviches: 'ceviche-mixto.svg',
  Promociones: 'rolls.webp',
  Bebidas: 'bebidas.webp',
}

function FoodImage({ fallback, ...props }) {
  return <img {...props} onError={(event) => {
    const image = event.currentTarget
    const fallbackSrc = `${ASSET_BASE}${fallback}`
    if (image.getAttribute('src') !== fallbackSrc) image.src = fallbackSrc
  }} />
}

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
    }} className="fixed inset-x-0 top-0 z-50 border-b border-white/10 shadow-2xl shadow-black/30 backdrop-blur-xl" style={{ background: 'rgba(10, 10, 12, 0.88)', backdropFilter: 'blur(14px)' }}>
      <nav aria-label="Navegación principal" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button className="flex items-center gap-3" onClick={() => scrollToId('inicio')} aria-label="Ir al inicio">
          <img src={LOGO_SRC} width="64" height="64" alt="" className="h-16 w-16 rounded-2xl border border-white/20 bg-white object-contain object-center p-0.5 shadow-lg shadow-brand-red/20 sm:h-16 sm:w-16" />
          <div className="text-left leading-none">
            <span className="block text-lg font-black tracking-[0.16em] text-white" style={{ color: '#ffffff' }}>CARTA</span>
            <span className="block text-xs font-bold tracking-[0.32em] text-brand-red" style={{ color: '#e21f26' }}>SUSHI</span>
          </div>
        </button>

        <div className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <button key={item.label} onClick={() => handleNav(item.action)} className="rounded-full px-5 py-2 text-sm font-bold uppercase tracking-[0.16em] text-white/80 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={onCartOpen} className="relative rounded-full bg-brand-red px-4 py-3 text-white shadow-lg shadow-brand-red/30 transition hover:-translate-y-0.5 hover:bg-red-600" aria-label={`Abrir carrito, ${cartCount} productos`}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-black text-brand-red">{cartCount}</span>}
          </button>
          <button ref={menuToggle} className="rounded-full border border-white/15 p-3 text-white md:hidden" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls="menu-movil" aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div id="menu-movil" hidden={!isOpen} className="border-t border-white/10 bg-graphite px-4 pb-4 md:hidden">
          {navItems.map((item) => (
            <button key={item.label} onClick={() => handleNav(item.action)} className="mt-2 block w-full rounded-2xl bg-white/5 px-4 py-3 text-left text-sm font-bold uppercase tracking-[0.16em] text-white">
              {item.label}
            </button>
          ))}
        </div>
    </header>
  )
}

function HeroBanner({ onCartOpen }) {
  return (
    <section id="inicio" className="relative isolate min-h-screen overflow-hidden bg-graphite pt-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(226,31,38,0.35),transparent_26%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.12),transparent_22%)]" />
      <div className="absolute -left-20 top-28 h-72 w-72 rounded-full border border-brand-red/40" />
      <div className="diagonal-stripe absolute right-0 top-0 h-full w-1/2 opacity-70" />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex rounded-full border border-brand-red/30 bg-brand-red px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white shadow-lg shadow-brand-red/25">
            NUEVO
          </div>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Roll Especial <span className="inline-block text-brand-red">de autor</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-white/75 sm:text-xl">
            Sushi, ceviche y sabores frescos para compartir.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId('carta')} className="rounded-full border-2 border-white bg-white px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-[#101114] shadow-2xl shadow-white/10 transition hover:-translate-y-1 hover:border-brand-red hover:bg-stone-100" style={{ background: '#ffffff', color: '#101114' }}>
              Ver carta
            </button>
            <button onClick={onCartOpen} className="rounded-full border-2 border-brand-red bg-brand-red px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-2xl shadow-brand-red/30 transition hover:-translate-y-1 hover:bg-red-700 active:bg-red-800" style={{ background: '#e21f26', color: '#ffffff' }}>
              Ir al carrito
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl">
          <div className="absolute -inset-5 rotate-[-7deg] rounded-[3rem] bg-brand-red/90 blur-sm" />
          <div className="absolute right-4 top-4 z-10 rounded-3xl border border-brand-red/20 bg-white px-5 py-4 text-[#101114] shadow-2xl shadow-black/30 sm:-right-4 sm:-top-6" style={{ background: '#ffffff', color: '#101114' }}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-red" style={{ color: '#e21f26' }}>Desde</p>
            <p className="text-3xl font-black leading-none text-[#101114]" style={{ color: '#101114' }}>$6.900</p>
          </div>
          <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white p-3 shadow-2xl shadow-black/40">
            <FoodImage fallback="rolls.webp" src="https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1300&q=85" alt="Roll especial acevichado" fetchPriority="high" className="h-[360px] w-full rounded-[2.4rem] object-cover sm:h-[520px]" />
            <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/95 px-5 py-4 text-[#101114] shadow-2xl backdrop-blur sm:bottom-8 sm:left-8 sm:right-auto" style={{ background: 'rgba(255,255,255,0.96)', color: '#101114' }}>
              <p className="text-sm font-black uppercase tracking-[0.18em]">
                <span style={{ color: '#101114' }}>Carta</span> <span style={{ color: '#e21f26' }}>Sushi</span>
              </p>
              <p className="mt-1 text-xl font-black text-[#101114] sm:text-2xl" style={{ color: '#101114' }}>Sushi fresco para compartir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, quantity = 0, onAdd, onDecrease }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-xl shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-red/10">
      <div className="relative h-52 overflow-hidden">
        <FoodImage src={product.image} fallback={fallbackPhotos[product.category]} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        <div className="absolute left-4 top-4 rounded-full bg-graphite px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-white">{product.category}</div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h4 className="text-xl font-black text-graphite">{product.name}</h4>
          <p className="shrink-0 text-lg font-black text-brand-red">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-2 min-h-12 text-sm leading-6 text-neutral-600">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          {quantity > 0 ? (
            <div className="flex items-center rounded-full bg-neutral-100 p-1">
              <button onClick={() => onDecrease(product.id)} className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-white text-graphite shadow-sm" aria-label={`Disminuir ${product.name}`}><Minus size={17} /></button>
              <span className="w-10 text-center text-sm font-black text-graphite">{quantity}</span>
              <button onClick={() => onAdd(product)} className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand-red bg-graphite text-white shadow-sm shadow-brand-red/25 transition hover:bg-neutral-800" style={{ background: '#101114', borderColor: '#e21f26', color: '#ffffff' }} aria-label={`Aumentar ${product.name}`}><Plus size={17} /></button>
            </div>
          ) : (
            <span className="text-xs font-black uppercase tracking-[0.2em] text-neutral-400">Listo para pedir</span>
          )}
          <button onClick={() => onAdd(product)} aria-label={`Agregar ${product.name}`} className="rounded-full bg-brand-red px-5 py-3 text-sm font-black uppercase tracking-[0.14em] text-white shadow-lg shadow-brand-red/20 transition hover:bg-red-700" style={{ background: '#e21f26', color: '#ffffff' }}>
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}

function MenuSection({ cart, onAdd, onDecrease }) {
  return (
    <section id="carta" aria-labelledby="menu-title" className="bg-stone-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-brand-red">Carta</p>
            <h2 id="menu-title" className="mt-3 text-4xl font-black text-graphite sm:text-5xl">Sabores directos al carrito</h2>
          </div>
          <p className="max-w-md text-neutral-600">Elige rolls, handrolls, ceviches, promociones y bebidas. Agrega tus favoritos al carrito y revisa tu pedido.</p>
        </div>

        <div className="space-y-14">
          {categories.map((category) => (
            <div key={category}>
              <div className="mb-6 flex items-center gap-4">
                <h3 className="text-2xl font-black text-graphite">{category}</h3>
                <div className="h-px flex-1 bg-gradient-to-r from-brand-red/60 to-transparent" />
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      <div className="cart-overlay absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} aria-hidden="true" />
      <aside className="cart-panel absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300">
        <div className="flex items-center justify-between border-b border-neutral-200 p-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-red">Tu pedido</p>
            <h2 id="cart-title" className="text-2xl font-black text-graphite">Carrito</h2>
          </div>
          <button onClick={onClose} autoFocus className="rounded-full bg-neutral-100 p-3 text-graphite" aria-label="Cerrar carrito"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="grid h-full place-items-center rounded-[2rem] border border-dashed border-neutral-300 p-8 text-center">
              <div>
                <ShoppingBag className="mx-auto text-brand-red" size={42} />
                <p className="mt-4 text-xl font-black text-graphite">Tu carrito está vacío</p>
                <p className="mt-2 text-sm text-neutral-500">Agrega productos de la carta para armar tu pedido.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="rounded-3xl border border-neutral-200 p-4">
                  <div className="flex gap-4">
                    <FoodImage src={product.image} fallback={fallbackPhotos[product.category]} alt="" loading="lazy" decoding="async" className="h-20 w-20 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between gap-3">
                        <h3 className="font-black text-graphite">{product.name}</h3>
                        <button onClick={() => onRemove(product.id)} className="text-neutral-400 transition hover:text-brand-red" aria-label={`Eliminar ${product.name}`}><Trash2 size={18} /></button>
                      </div>
                      <p className="mt-1 text-sm text-neutral-500">Unitario: {formatPrice(product.price)}</p>
                      <p className="mt-1 text-sm font-black text-brand-red">Total producto: {formatPrice(product.price * quantity)}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-neutral-500">Cantidad</span>
                    <div className="flex items-center rounded-full bg-neutral-100 p-1">
                      <button onClick={() => onDecrease(product.id)} className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-graphite shadow-sm" aria-label={`Disminuir ${product.name}`}><Minus size={18} /></button>
                      <span className="w-10 text-center text-sm font-black text-graphite">{quantity}</span>
                      <button onClick={() => onAdd(product)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-red bg-graphite text-white shadow-lg shadow-brand-red/25 transition hover:bg-neutral-800" style={{ background: '#101114', borderColor: '#e21f26', color: '#ffffff' }} aria-label={`Aumentar ${product.name}`}><Plus size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-neutral-200 bg-white p-5 shadow-[0_-18px_40px_rgba(0,0,0,0.08)]">
          <div className="space-y-2 rounded-3xl bg-neutral-100 p-4">
            <div className="flex justify-between text-sm font-bold text-neutral-600"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-xl font-black text-graphite"><span>Total final</span><span>{formatPrice(total)}</span></div>
          </div>
          {cartItems.length > 0 && (whatsappLink ? (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-4 block w-full rounded-full bg-brand-red px-6 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-white shadow-xl shadow-brand-red/30 ring-1 ring-red-700/20 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-brand-red/40">
              Finalizar pedido
            </a>
          ) : (
            <button type="button" disabled aria-describedby="whatsapp-status" className="mt-4 block w-full cursor-not-allowed rounded-full bg-brand-red px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-white opacity-60">
              Finalizar pedido
            </button>
          ))}
          {!whatsappLink && <p id="whatsapp-status" className="mt-3 text-center text-xs text-neutral-600">El envío por WhatsApp estará disponible cuando se configure un número de contacto.</p>}
        </div>
      </aside>
    </dialog>
  )
}

function AboutMenu() {
  return (
    <section id="sobre-la-carta" tabIndex={-1} className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto min-h-[360px] max-w-7xl overflow-hidden rounded-[2.5rem] bg-stone-100 p-8 shadow-2xl shadow-black/10 sm:p-10">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(226,31,38,0.95)_0_18%,transparent_18%_100%)]" />
        <div className="absolute bottom-8 right-8 h-48 w-48 rounded-full bg-brand-red/15" />
        <div className="relative max-w-lg">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-brand-red">Sobre la carta</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-graphite">Sabores frescos para compartir.</h2>
          <p className="mt-5 text-neutral-600">Rolls, handrolls y ceviches con salsas cítricas y texturas crujientes.</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-black px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={LOGO_SRC} width="56" height="56" alt="" className="h-14 w-14 rounded-xl bg-white object-contain object-center p-0.5" />
          <p className="text-sm text-white/60">Carta gastronómica</p>
        </div>
        <a href="#inicio" className="rounded-full bg-white/10 px-3 py-2 text-sm font-black transition hover:bg-brand-red">Volver al inicio</a>
      </div>
    </footer>
  )
}

function FloatingCartButton({ cartCount, onCartOpen }) {
  return (
    <button
      onClick={onCartOpen}
      className="floating-cart fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/20 bg-brand-red px-5 py-4 text-white shadow-2xl shadow-brand-red/40 transition hover:-translate-y-1 hover:bg-red-700 sm:bottom-7 sm:right-7 sm:px-6"
      style={{ background: '#e21f26', color: '#ffffff' }}
      aria-label={`Abrir carrito, ${cartCount} productos`}
    >
      <span className="grid h-12 w-12 place-items-center rounded-full bg-[#101114] text-white shadow-lg" style={{ background: '#101114', color: '#ffffff' }}>
        <ShoppingBag size={26} />
      </span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-base font-black uppercase tracking-[0.12em] text-white" style={{ color: '#ffffff' }}>Carrito</span>
        <span className="mt-1 text-xs font-bold text-white/85" style={{ color: 'rgba(255,255,255,0.86)' }}>{cartCount > 0 ? `${cartCount} producto${cartCount === 1 ? '' : 's'}` : 'Ver pedido'}</span>
      </span>
      {cartCount > 0 && <span className="absolute -right-2 -top-2 grid h-8 min-w-8 place-items-center rounded-full border-2 border-brand-red bg-white px-2 text-sm font-black text-brand-red shadow-lg" style={{ background: '#ffffff', color: '#e21f26' }}>{cartCount}</span>}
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
      <Header cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <main id="contenido" tabIndex={-1}>
        <HeroBanner onCartOpen={() => setIsCartOpen(true)} />
        <MenuSection cart={cart} onAdd={addProductAndOpenCart} onDecrease={decreaseQuantity} />
        <AboutMenu />
      </main>
      <Footer />
      <FloatingCartButton cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} cartItems={cartItems} subtotal={subtotal} onClose={() => setIsCartOpen(false)} onAdd={addToCart} onDecrease={decreaseQuantity} onRemove={removeFromCart} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
