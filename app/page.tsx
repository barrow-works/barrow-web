'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, Bookmark, CalendarDays,
  Check, ChevronDown, CircleHelp, Compass, Hammer, Heart, LayoutDashboard,
  MapPin, Menu, Plus, Search, Settings2, ShieldCheck, Sparkles, Sprout,
  Wrench, X,
} from 'lucide-react'

const items = [
  { name: 'Makita 18V Brushless Drill', category: 'Power tools', rate: 8, deposit: 35, distance: '0.4 mi away', owner: 'Maya Chen', initials: 'MC', image: true, tint: 'sage', rating: '4.9', available: 'Available today' },
  { name: 'Weekend garden kit', category: 'Garden', rate: 12, deposit: 25, distance: '0.7 mi away', owner: 'Theo Brooks', initials: 'TB', tint: 'peach', rating: '5.0', available: 'Available tomorrow' },
  { name: 'Ladder · 8 ft fiberglass', category: 'Home & repair', rate: 5, deposit: 20, distance: '1.2 mi away', owner: 'Nina Patel', initials: 'NP', tint: 'blue', rating: '4.8', available: 'Available today' },
  { name: 'Camp kitchen bundle', category: 'Outdoors', rate: 9, deposit: 30, distance: '1.6 mi away', owner: 'Sam Rivera', initials: 'SR', tint: 'yellow', rating: '4.9', available: 'Available this weekend' },
]
const categories = ['All gear', 'Power tools', 'Garden', 'Home & repair', 'Outdoors']

export default function Page() {
  const [category, setCategory] = useState('All gear')
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const filtered = useMemo(() => items.filter(item => (category === 'All gear' || item.category === category) && item.name.toLowerCase().includes(query.toLowerCase())), [category, query])
  const toggleSaved = (name: string) => setSaved(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])
  const book = (name: string) => { setNotice(`${name} added to your booking list`); window.setTimeout(() => setNotice(''), 3000) }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand"><span className="brand-mark"><Sprout size={20} strokeWidth={2.4} /></span><span>barrow<span className="brand-period">.</span></span></div>
        <div className="pool-switch"><div className="pool-icon">NB</div><div className="pool-copy"><span>YOUR COMMUNITY</span><strong>Northside Co-op</strong></div><ChevronDown size={15} /></div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#explore"><Compass size={18}/><span>Explore gear</span><span className="nav-count">12</span></a>
          <a className="nav-item" href="#bookings"><CalendarDays size={18}/><span>My bookings</span><span className="nav-badge">2</span></a>
          <a className="nav-item" href="#saved"><Bookmark size={18}/><span>Saved items</span></a>
          <a className="nav-item" href="#maintenance"><Wrench size={18}/><span>Maintenance fund</span></a>
        </nav>
        <div className="sidebar-divider" />
        <div className="nav-label">YOUR COMMUNITY</div>
        <nav className="main-nav" aria-label="Community navigation">
          <a className="nav-item" href="#members"><span className="member-stack"><i>M</i><i>T</i><i>+</i></span><span>Members</span></a>
          <a className="nav-item" href="#steward"><ShieldCheck size={18}/><span>Steward space</span></a>
        </nav>
        <div className="sidebar-spacer" />
        <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>New around here?</strong><p>See how sharing works in your co-op.</p><button onClick={() => setNotice('Welcome to Barrow — share the load, together.')}>Take a quick tour <ArrowRight size={14}/></button></div>
        <button className="profile"><div className="avatar avatar-me">JD</div><span className="profile-copy"><strong>Jordan Davis</strong><small>Community member</small></span><Settings2 size={17} /></button>
      </aside>
      {mobileMenu && <button className="scrim" aria-label="Close menu" onClick={() => setMobileMenu(false)} />}

      <section className="main-area" id="explore">
        <header className="topbar"><button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={20}/> : <Menu size={20}/>}</button><div className="breadcrumb">Northside Co-op <span>/</span> <strong>Explore gear</strong></div><div className="top-actions"><span className="network-pill"><i /> Stellar testnet</span><button className="icon-button notification" aria-label="Notifications" onClick={() => setNotice('You’re all caught up!')}><Bell size={18}/><i /></button><div className="avatar avatar-me top-avatar">JD</div></div></header>
        <div className="content-wrap">
          <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR NEIGHBORHOOD, SHARED</div><h1>Good things are<br className="mobile-break"/> <span>better borrowed.</span></h1><p className="welcome-sub">Find the right tool for the job, from people just around the corner.</p></div><button className="list-button" onClick={() => setNotice('Listing flow is coming soon')}><Plus size={17}/> List an item</button></section>

          <section className="hero-card" aria-label="Community impact">
            <div className="hero-copy"><div className="hero-kicker"><span className="live-dot"/> THE NORTHSIDE EFFECT</div><h2>We&apos;re making<br/>more with <em>less.</em></h2><p>Every borrow keeps good gear in use and our community a little closer.</p><a href="#impact">See your community impact <ArrowRight size={15}/></a></div>
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-stat-float"><span>THIS MONTH</span><strong>84 <small>borrows</small></strong><div className="stat-trend"><ArrowUpRight size={13}/> 18% <span>vs last month</span></div></div><div className="hero-plant plant-one">✳</div><div className="hero-plant plant-two">✳</div><div className="hero-coin">✳</div></div>
            <div className="hero-bottom"><span><span className="people-dots"><i>J</i><i>M</i><i>T</i><i>+</i></span> <strong>32 neighbors</strong> sharing this month</span><span className="impact-link" id="impact"><span className="impact-leaf"><Sprout size={14}/></span> $248 saved together</span></div>
          </section>

          <section className="discovery-section"><div className="section-heading"><div><div className="eyebrow section-eyebrow">THE COMMUNITY TOOLSHED</div><h2>Find your next <span>favorite.</span></h2></div><button className="text-link" onClick={() => { setCategory('All gear'); setQuery('') }}>Browse all gear <ArrowRight size={15}/></button></div>
            <div className="discovery-controls"><div className="category-tabs" role="tablist" aria-label="Filter equipment category">{categories.map(cat => <button key={cat} className={`category-tab ${category === cat ? 'selected' : ''}`} role="tab" aria-selected={category === cat} onClick={() => setCategory(cat)}>{cat}</button>)}</div><label className="search-box"><Search size={17}/><input aria-label="Search gear" placeholder="Search the shed..." value={query} onChange={event => setQuery(event.target.value)}/><kbd>⌘ K</kbd></label></div>
            <div className="equipment-grid">{filtered.map((item, index) => <article className="gear-card" key={item.name} style={{animationDelay: `${index * 90}ms`}}><div className={`gear-image ${item.tint}`}>{item.image ? <img src="/barrow-drill.png" alt="Cordless drill and tool case on a workbench"/> : <div className={`gear-illustration ${item.tint}`} aria-hidden="true">{item.tint === 'peach' ? <><span>✳</span><div className="shovel-handle"/><div className="shovel-head"/><div className="glove-shape"/></> : item.tint === 'blue' ? <><div className="ladder-left"/><div className="ladder-right"/><i className="rung r1"/><i className="rung r2"/><i className="rung r3"/><i className="rung r4"/><i className="rung r5"/></> : <><div className="camp-pot"/><div className="camp-pot-lid"/><div className="camp-burner"/><i className="camp-flame"/></>}</div>}<button className={`save-button ${saved.includes(item.name) ? 'is-saved' : ''}`} aria-label={saved.includes(item.name) ? `Remove ${item.name} from saved` : `Save ${item.name}`} onClick={() => toggleSaved(item.name)}><Heart size={17} fill={saved.includes(item.name) ? 'currentColor' : 'none'}/></button><span className="availability"><i/> {item.available}</span></div><div className="gear-info"><div className="gear-category">{item.category}<span>•</span><MapPin size={12}/>{item.distance}</div><h3>{item.name}</h3><div className="gear-owner"><span className={`avatar avatar-${item.initials.toLowerCase()}`}>{item.initials}</span><span>Shared by <strong>{item.owner}</strong></span><span className="rating">★ {item.rating}</span></div><div className="gear-footer"><div className="price"><strong>${item.rate}</strong><span>/ hour</span><small>· ${item.deposit} refundable deposit</small></div><button className="book-button" onClick={() => book(item.name)}>Book <ArrowRight size={14}/></button></div></div></article>)}</div>
            {filtered.length === 0 && <div className="empty-state"><Search size={22}/><strong>No gear found just yet</strong><span>Try another search or explore a different category.</span><button onClick={() => {setQuery('');setCategory('All gear')}}>Clear filters</button></div>}
          </section>

          <section className="bottom-grid"><article className="booking-panel" id="bookings"><div className="panel-heading"><div><span className="eyebrow section-eyebrow">COMING UP</span><h2>Your next pickups</h2></div><button className="small-arrow" aria-label="See all bookings"><ArrowRight size={16}/></button></div><div className="booking-row"><div className="date-tile"><span>JUN</span><strong>18</strong></div><div className="booking-desc"><strong>Makita brushless drill</strong><span><CalendarDays size={13}/> Wed, 9:00 AM – 1:00 PM</span><small><MapPin size={12}/> 14 Willow St · Maya&apos;s workshop</small></div><span className="booking-status">Confirmed</span></div><div className="booking-row"><div className="date-tile date-tile-coral"><span>JUN</span><strong>21</strong></div><div className="booking-desc"><strong>Weekend garden kit</strong><span><CalendarDays size={13}/> Sat, 10:00 AM – 2:00 PM</span><small><MapPin size={12}/> 8 Maple Ave · Theo&apos;s porch</small></div><span className="booking-status awaiting"><i/> Pickup soon</span></div></article>
            <article className="fund-panel" id="maintenance"><div className="fund-top"><div className="fund-icon"><Hammer size={18}/></div><span className="fund-label">COMMUNITY MAINTENANCE FUND</span><span className="fund-arrow"><ArrowUpRight size={16}/></span></div><strong className="fund-total">$1,284<span>.50</span></strong><p>Ready to keep our shared gear in great shape.</p><div className="fund-progress"><span style={{width:'68%'}}/></div><div className="fund-bottom"><span><ArrowDownLeft size={13}/> +$86.20 this month</span><button onClick={() => setNotice('Maintenance fund details opened')}>View fund <ArrowRight size={13}/></button></div></article></section>
          <footer className="page-footer"><span>Made for neighbors, by neighbors <span className="footer-heart">♥</span></span><span><span className="secure-mark"><Check size={11}/></span> Secured on Stellar <span className="footer-sep">·</span> <button onClick={() => setNotice('Barrow is built for communities that share.')}>How it works</button></span></footer>
        </div>
      </section>
      {notice && <div className="toast" role="status"><span className="toast-check"><Check size={14}/></span>{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15}/></button></div>}
    </main>
  )
}
