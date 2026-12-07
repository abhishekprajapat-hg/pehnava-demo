import React, { createContext, useContext, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { catalog, stores } from './catalog.js'
import './styles.css'

const Instagram = stores.pehnava.instagram
const sections = ['New In', 'Tops', 'Winterwear', 'Dresses']
const slug = name => name.toLowerCase().replaceAll(' ', '-')
const money = amount => '₹' + amount.toLocaleString('en-IN')
const picture = name => '/images/' + name + '.webp'
const Store = createContext()
const useStore = () => useContext(Store)

function useSaved(label, initial) {
  const key = 'pehnava:' + label
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial }
    catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) }
    catch { /* The current tab can still complete the demo. */ }
  }, [key, value])
  return [value, setValue]
}

const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.25"/><path d="m15 15 5 5"/></>,
  bag: <><path d="M5 8h14l1.2 13H3.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  account: <><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
}
function Icon({ name }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
function Wordmark() {
  return <Link className="wordmark" to="/" aria-label="Pehnava by Bhumi home">Pehnava<span>BY BHUMI</span></Link>
}
function Header() {
  const { bag } = useStore()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const handleKey = event => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])
  const count = bag.reduce((sum, item) => sum + item.quantity, 0)
  return <header className="header">
    <div className="store-strip"><Link to="/contact">Nanda Nagar boutique <span aria-hidden="true">·</span> Open 11 am–10 pm <span aria-hidden="true">↗</span></Link></div>
    <div className="brand-line">
      <button className="menu-toggle icon-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="store-menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
      <Wordmark/>
      <div className="tools">
        <Link aria-label="Search" to="/search"><Icon name="search"/><span>Search</span></Link>
        <Link aria-label="My account" to="/account" className="account-link"><Icon name="account"/></Link>
        <Link aria-label={`Shopping bag, ${count} items`} to="/bag"><Icon name="bag"/><span>Bag</span>{count > 0 && <small>{count}</small>}</Link>
      </div>
    </div>
    <nav id="store-menu" aria-label="Main navigation" className={open ? 'main-nav is-open' : 'main-nav'}>
      <NavLink to="/shop" end onClick={() => setOpen(false)}>Shop all</NavLink>
      {sections.map(name => <NavLink key={name} to={'/shop/' + slug(name)} onClick={() => setOpen(false)}>{name}</NavLink>)}
      <Link className="mobile-only" to="/contact" onClick={() => setOpen(false)}>Visit the store</Link>
      <Link className="mobile-only" to="/account" onClick={() => setOpen(false)}>My account</Link>
    </nav>
  </header>
}
function Footer() {
  return <footer className="footer">
    <div className="footer-brand"><Wordmark/><a className="instagram" href={Instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> @phenava_.in</a></div>
    <nav aria-label="Footer collections"><h2>Collections</h2>{sections.map(name => <Link key={name} to={'/shop/' + slug(name)}>{name}</Link>)}</nav>
    <nav aria-label="Customer care"><h2>The boutique</h2><Link to="/about">Our story</Link><Link to="/contact">Visit & contact</Link><Link to="/help">Help & policies</Link><Link to="/account/orders">My orders</Link></nav>
  </footer>
}
function Tile({ product }) {
  return <article className="product-tile">
    <Link to={'/product/' + product.id}>
      <div className="tile-image"><img src={product.images[0]} alt={product.name} loading="lazy"/></div>
      <div className="tile-meta"><span className="tile-colour"><i style={{background: product.swatch}}/>{product.colour}</span><span>{money(product.price)}</span></div>
      <h3 className="tile-name">{product.name}</h3>
    </Link>
  </article>
}
function ProductGrid({ products }) {
  return <div className="product-grid">{products.map(product => <Tile key={product.id} product={product}/>)}</div>
}
function Home() {
  return <main id="main" className="home">
    <section className="hero" aria-labelledby="winter-heading">
      <div className="campaign-cover">
        <img className="campaign-image" src={picture('winter-campaign')} fetchPriority="high" alt="Two models in a burgundy quilted jacket and an espresso coat in a sunlit sandstone arcade"/>
        <div className="campaign-copy">
          <h1 id="winter-heading">Winter,<br/><em>in layers.</em></h1>
          <Link className="campaign-link" to="/shop/winterwear">Shop winterwear <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="campaign-looks">
        <h2>In the frame</h2>
        {['quilted-collar-jacket', 'wool-blend-coat'].map(id => {
          const item = catalog.find(product => product.id === id)
          return <Link key={id} to={'/product/' + id}>
            <img src={item.images[0]} alt=""/>
            <span>{item.name}<small>{money(item.price)}</small></span>
            <span className="look-arrow" aria-hidden="true">↗</span>
          </Link>
        })}
      </div>
    </section>
    <section className="featured wrap">
      <div className="section-heading"><h2>New in</h2><Link to="/shop/new-in">View all</Link></div>
      <ProductGrid products={catalog.filter(product => product.newArrival).slice(0, 4)}/>
    </section>
    <section className="collection-index">
      <div className="section-heading"><h2>The collections</h2><Link to="/shop">Shop all styles →</Link></div>
      <div className="categories">{sections.slice(1).map(name => <Link key={name} to={'/shop/' + slug(name)}><img loading="lazy" src={picture(slug(name))} alt=""/><span>{name} <span aria-hidden="true">↗</span></span></Link>)}</div>
    </section>
  </main>
}
function Shop() {
  const { category } = useParams()
  const title = sections.find(name => slug(name) === category) || 'Shop all'
  const [filter, setFilter] = useState(false)
  const [under, setUnder] = useState(false)
  const [sort, setSort] = useState('featured')
  if (category && title === 'Shop all') return <Missing/>
  const collection = catalog.filter(product =>
    !category || (title === 'New In' ? product.newArrival : product.category === title)
  )
  let products = under ? collection.filter(product => product.price < 1500) : collection
  if (sort === 'low') products = products.toSorted((a, b) => a.price - b.price)
  if (sort === 'high') products = products.toSorted((a, b) => b.price - a.price)
  return <main id="main" className="wrap page">
    <div className="collection-masthead">
      <h1>{title}</h1>
      <div aria-hidden="true">{collection.slice(0, 3).map(item => <img key={item.id} src={item.images[0]} alt=""/>)}</div>
    </div>
    <nav className="category-nav" aria-label="Collections"><NavLink to="/shop" end>All</NavLink>{sections.map(name => <NavLink key={name} to={'/shop/' + slug(name)}>{name}</NavLink>)}</nav>
    <div className="filter-bar">
      <button onClick={() => setFilter(!filter)} aria-expanded={filter} className="text-button">Filter{under ? ' (1)' : ''}</button>
      <span aria-live="polite">{products.length} styles</span>
      <label>Sort by <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
    </div>
    {filter && <div className="filter-panel"><label><input type="checkbox" checked={under} onChange={event => setUnder(event.target.checked)}/> Under ₹1,500</label>{under && <button className="text-button underlined" onClick={() => setUnder(false)}>Clear filter</button>}</div>}
    {products.length ? <ProductGrid products={products}/> : <p className="empty">No styles match this filter.</p>}
  </main>
}
function ProductRoute() {
  const { id } = useParams()
  const product = catalog.find(item => item.id === id)
  return product ? <Product key={id} product={product}/> : <Missing/>
}
function Product({ product }) {
  const { setBag } = useStore()
  const [image, setImage] = useState(0)
  const [size, setSize] = useState('')
  const [message, setMessage] = useState('')
  const [guide, setGuide] = useState(false)
  function add(event) {
    event.preventDefault()
    if (!size) return setMessage('Please choose a size.')
    setBag(items => {
      const match = items.find(item => item.id === product.id && item.size === size)
      return match ? items.map(item => item === match ? { ...item, quantity: item.quantity + 1 } : item) :
        [...items, { id: product.id, size, quantity: 1 }]
    })
    setMessage('Added to your bag.')
  }
  return <main id="main" className="wrap page">
    <div className="crumb"><Link to="/shop">Shop</Link> / <Link to={'/shop/' + slug(product.category)}>{product.category}</Link> / {product.name}</div>
    <div className="product-layout">
      <div className="gallery">
        <img className="product-photo" src={product.images[image]} alt={product.name + (image === 1 ? ' back view' : image === 2 ? ' fabric detail' : '')}/>
        {product.images.length > 1 && <div className="thumbnails">{product.images.map((source, index) => <button key={source} aria-label={['Front view', 'Back view', 'Fabric detail'][index]} aria-pressed={image === index} onClick={() => setImage(index)}><img src={source} alt=""/></button>)}</div>}
      </div>
      <div className="product-info">
        <Link className="collection-label" to={'/shop/' + slug(product.category)}>{product.category}</Link><h1>{product.name}</h1><p className="price">{money(product.price)}</p>
        <div className="choice">Colour <strong>{product.colour}</strong><span className="swatch" style={{ background: product.swatch }}/></div>
        <form onSubmit={add}>
          <fieldset className="choice"><legend>Size</legend>
            <div className="sizes">{product.sizes.map(option => <label key={option}><input type="radio" name="size" value={option} checked={size === option} onChange={() => { setSize(option); setMessage('') }}/><span>{option}</span></label>)}
              <button type="button" className="text-button underlined" aria-expanded={guide} onClick={() => setGuide(!guide)}>Size guide</button></div>
            {guide && <p className="muted">Sample bust measurements in inches. S 34 · M 36 · L 38 · XL 40.</p>}
          </fieldset>
          <button className="button wide">Add to bag</button>
        </form>
        <p role="status" className="product-status">{message}{message.startsWith('Added') && <> <Link to="/bag">View bag</Link></>}</p>
        <a className="button outline wide" href={Instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> Ask on Instagram</a>
        <div className="specs"><details open><summary>Fit</summary><p>{product.description}</p></details><details><summary>Care</summary><p>Follow the care label on the garment.</p></details></div>
      </div>
    </div>
  </main>
}
function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const products = query ? catalog.filter(item => `${item.name} ${item.category} ${item.colour}`.toLowerCase().includes(query.toLowerCase())) : []
  return <main id="main" className="wrap page">
    <h1>Search the collection</h1>
    <form className="search-form" key={query} onSubmit={event => {
      event.preventDefault()
      const term = new FormData(event.currentTarget).get('q').trim()
      setParams(term ? { q: term } : {})
    }}>
      <input aria-label="Search products" name="q" type="search" placeholder="Search tops, jackets, dresses…" defaultValue={query}/>
      <button className="button">Search</button>
    </form>
    {query ? <><p role="status">{products.length} results for “{query}”</p>{products.length ? <ProductGrid products={products}/> : <p>Try a product type or colour.</p>}</> : <section className="search-edits"><div className="section-heading"><h2>New arrivals</h2><Link to="/shop">Browse all styles →</Link></div><ProductGrid products={catalog.filter(item => item.newArrival).slice(0, 3)}/></section>}
  </main>
}
function Summary({ subtotal, shipping, children }) {
  return <aside className="summary"><h2>Order summary</h2>
    <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
    <div className="summary-row"><span>Delivery</span><span>{shipping == null ? 'Calculated at checkout' : money(shipping)}</span></div>
    <div className="summary-row total"><strong>{shipping == null ? 'Estimated total' : 'Total'}</strong><strong>{money(subtotal + (shipping || 0))}</strong></div>
    {children}
  </aside>
}
function Bag() {
  const { lines, subtotal, setBag } = useStore()
  function update(line, quantity) {
    setBag(items => items.flatMap(item => item.id === line.id && item.size === line.size ? (quantity ? [{ ...item, quantity }] : []) : [item]))
  }
  return <main id="main" className="wrap page">
    <h1>Shopping bag{lines.length ? ` (${lines.reduce((sum, line) => sum + line.quantity, 0)})` : ''}</h1>
    {lines.length ? <div className="commerce-layout">
      <div>
        {lines.map(line => <article className="bag-item" key={line.id + line.size}>
          <Link to={'/product/' + line.id}><img src={line.image} alt={line.name}/></Link>
          <div><Link to={'/product/' + line.id}><h2>{line.name}</h2></Link><p>{line.colour} / {line.size}</p>
            <div className="quantity"><button aria-label={'Decrease quantity of ' + line.name} disabled={line.quantity === 1} onClick={() => update(line, line.quantity - 1)}>−</button><span>{line.quantity}</span><button aria-label={'Increase quantity of ' + line.name} onClick={() => update(line, line.quantity + 1)}>+</button></div>
            <button className="text-button underlined" onClick={() => update(line, 0)}>Remove</button>
          </div><strong>{money(line.price * line.quantity)}</strong>
        </article>)}
        <a className="instagram" href={Instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> Need help? Message us on Instagram</a>
      </div>
      <Summary subtotal={subtotal}><Link className="button wide" to="/checkout">Checkout</Link></Summary>
    </div> : <Empty heading="Your bag is empty" action="Explore the shop" to="/shop"/>}
  </main>
}
function Field({ label, name, type = 'text', ...props }) {
  return <label className="field">{label}<input name={name} type={type} required {...props}/></label>
}
function Checkout() {
  const { lines, subtotal, setOrders, setBag } = useStore()
  const [delivery, setDelivery] = useState('delivery')
  const go = useNavigate()
  const shipping = delivery === 'delivery' ? 79 : 0
  function place(event) {
    event.preventDefault()
    const order = { id: 'PH-' + crypto.randomUUID().slice(0, 8).toUpperCase(), created: new Date().toISOString(), lines, subtotal, shipping, delivery }
    setOrders(orders => [order, ...orders])
    setBag([])
    go('/orders/' + order.id + '/confirmed', { replace: true })
  }
  return <main id="main" className="wrap page">
    <h1>Checkout</h1>
    {!lines.length ? <Empty heading="Your bag is empty" action="Continue shopping" to="/shop"/> :
      <form className="commerce-layout" onSubmit={place}>
        <div className="checkout-fields">
          <p className="notice">Portfolio demo. Use sample details. No payment is collected.</p>
          <h2>Contact</h2>
          <div className="form-row"><Field label="Email address" name="email" type="email" autoComplete="email" placeholder="shopper@example.com"/><Field label="Phone number" name="phone" type="tel" autoComplete="tel"/></div>
          <fieldset><legend>Delivery</legend><div className="delivery-options">
            {['delivery', 'pickup'].map(option => <label key={option}><input type="radio" name="delivery" checked={delivery === option} onChange={() => setDelivery(option)}/> {option === 'delivery' ? 'Home delivery' : 'Store pickup'}</label>)}
          </div></fieldset>
          <Field label="Full name" name="name" autoComplete="name"/>
          {delivery === 'delivery' && <>
            <Field label="Street address" name="address" autoComplete="street-address"/>
            <div className="form-row"><Field label="City" name="city" autoComplete="address-level2"/><Field label="PIN code" name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code"/></div>
          </>}
        </div>
        <Summary subtotal={subtotal} shipping={shipping}>
          <div className="order-mini">{lines.map(line => <div key={line.id + line.size}><img src={line.image} alt=""/><span>{line.name}<small>{line.colour} / {line.size} × {line.quantity}</small></span><strong>{money(line.price * line.quantity)}</strong></div>)}</div>
          <button className="button wide">Place demo order</button>
        </Summary>
      </form>}
  </main>
}
function Empty({ heading, action, to }) {
  return <div className="empty"><h2>{heading}</h2><Link className="button" to={to}>{action}</Link></div>
}
function OrderScreen({ tracking }) {
  const { id } = useParams()
  const { orders } = useStore()
  const order = orders.find(record => record.id === id)
  if (!order) return <main id="main" className="wrap page"><Empty heading="Order not found in this browser" action="My orders" to="/account/orders"/></main>
  return <main id="main" className="wrap page narrow order-screen">
    {!tracking && <div className="confirm-mark" aria-hidden="true">✓</div>}
    <h1>{tracking ? 'Track order' : 'Thank you for your order'}</h1>
    <p>Order reference <strong>{id}</strong></p>
    {tracking && <ol className="timeline"><li aria-current="step">Order placed</li><li>Shipped</li><li>Delivered</li></ol>}
    <div className="order-mini">{order.lines.map(line => <div key={line.id + line.size}><img src={line.image} alt=""/><span>{line.name}<small>{line.colour} / {line.size} × {line.quantity}</small></span><strong>{money(line.price * line.quantity)}</strong></div>)}</div>
    <div className="summary-row total"><strong>Total</strong><strong>{money(order.subtotal + order.shipping)}</strong></div>
    <div className="action-row">{tracking ? <a className="button" href={Instagram} target="_blank" rel="noreferrer">Contact support</a> : <Link className="button" to={'/orders/' + id + '/track'}>Track order</Link>}<Link to="/shop">Continue shopping</Link></div>
  </main>
}
function Account() {
  const go = useNavigate()
  return <main id="main" className="wrap page"><div className="editorial account">
    <img src={picture('portrait')} alt="Wine-coloured knitwear from the winter edit"/>
    <div><h1>My account</h1><p>View the demo orders placed in this browser.</p><form onSubmit={event => { event.preventDefault(); go('/account/orders') }}><button className="button">View my orders</button></form></div>
  </div></main>
}
function Orders() {
  const { orders } = useStore()
  return <main id="main" className="wrap narrow page"><h1>My orders</h1>
    {orders.length ? orders.map(order => <article className="order-history" key={order.id}><div><h2>{order.id}</h2><p>{new Date(order.created).toLocaleDateString('en-IN')} · {money(order.subtotal + order.shipping)}</p></div><Link className="button outline" to={'/orders/' + order.id + '/track'}>View order</Link></article>) :
      <Empty heading="No orders yet" action="Explore the shop" to="/shop"/>}
  </main>
}
function About() {
  return <main id="main" className="wrap page"><section className="editorial"><div><h1>Pehnava<br/>by Bhumi</h1><p>A local fashion boutique in Nanda Nagar. Explore tops, winter layers, and dresses.</p><Link className="button" to="/contact">Visit the store</Link></div><img src={picture('about')} alt="Knitwear and dresses on a boutique clothing rail"/></section></main>
}
function Contact() {
  return <main id="main" className="wrap page"><section className="editorial"><div><h1>Visit us</h1><dl className="store-details"><dt>Location</dt><dd>Nanda Nagar</dd><dt>Store hours</dt><dd>11 am–10 pm</dd></dl><a className="button" href={Instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> Message us on Instagram</a></div><img src={picture('about')} alt="The Pehnava winter assortment"/></section></main>
}
const topics = {
  'Size & fit': 'Choose a size on the product page or message the boutique on Instagram for help with fit.',
  Shipping: 'Home delivery and store pickup are illustrated in the demo checkout. Ask the boutique about current delivery options.',
  Returns: 'Contact the boutique on Instagram for its current returns and exchange policy.',
  Privacy: 'This demo keeps your bag and mock orders in this browser. Contact and address fields are never saved.',
  Terms: 'Products and prices are examples. Demo checkout does not charge you or send an order to the boutique.',
}
function Help() {
  return <main id="main" className="wrap page help-layout">
    <div><h1>How can<br/><em>we help?</em></h1><a className="instagram" href={Instagram} target="_blank" rel="noreferrer"><Icon name="instagram"/> Contact the boutique</a></div>
    <div className="specs">{Object.entries(topics).map(([name, copy]) => <details key={name}><summary>{name}</summary><p>{copy}</p></details>)}</div>
  </main>
}
function Missing() {
  return <main id="main" className="wrap page"><Empty heading="Page not found" action="Back to home" to="/"/></main>
}
function App() {
  const [bag, setBag] = useSaved('bag', [])
  const [orders, setOrders] = useSaved('orders', [])
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const lines = bag.flatMap(item => {
    const product = catalog.find(product => product.id === item.id)
    if (!product) return []
    return [{ ...item, name: product.name, colour: product.colour, price: product.price, image: product.images[0] }]
  })
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0)
  return <Store.Provider value={{ bag, setBag, lines, subtotal, orders, setOrders }}>
    <a href="#main" className="skip">Skip to content</a><Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/shop/:category?" element={<Shop/>}/>
      <Route path="/product/:id" element={<ProductRoute/>}/>
      <Route path="/search" element={<Search/>}/>
      <Route path="/bag" element={<Bag/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/orders/:id/confirmed" element={<OrderScreen/>}/>
      <Route path="/orders/:id/track" element={<OrderScreen tracking/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/help" element={<Help/>}/>
      <Route path="/account" element={<Account/>}/>
      <Route path="/account/orders" element={<Orders/>}/>
      <Route path="*" element={<Missing/>}/>
    </Routes><Footer/>
  </Store.Provider>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
