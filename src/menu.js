export const products = [
  {
    id: 'roll-acevichado',
    category: 'Rolls',
    name: 'Roll acevichado',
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
    id: 'ceviche-citrico',
    category: 'Ceviches',
    name: 'Ceviche cítrico',
    description: 'Pescado blanco, ají amarillo, maíz tostado y limón.',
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

export const categories = ['Rolls', 'Handrolls', 'Ceviches', 'Promociones', 'Bebidas']
export const formatPrice = (value) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(value)
