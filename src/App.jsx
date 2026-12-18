import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import pawImg from './assets/paw.png'
import RescueStats from './components/RescueStats'

const EXPLORE_ITEMS = [
  { label: '입양하기', path: '/adopt' },
  { label: '분실동물 찾기', path: '/find' },
  { label: '봉사하기', path: '/volunteer' },
  { label: '후원하기', path: '/donate' },
]

const NAV_MENU = [
  ...EXPLORE_ITEMS.map(i => ({ label: i.label, path: i.path })),
  { label: 'ABOUT', path: '/about' },
]

const SERVICE_KEY = 'f61d2ae78e929d06835924c1bba234545768f2b670d9fd3848058a7adef8c0a6'

function prefetch(type) {
  const CACHE_TTL = 10 * 60 * 1000
  if (type === 'rescued') {
    const cached = (() => { try { return JSON.parse(sessionStorage.getItem('pawse_rescued_v2') || 'null') } catch { return null } })()
    if (cached && Date.now() - cached.ts < CACHE_TTL) return
    const end = new Date(), start = new Date()
    start.setMonth(start.getMonth() - 6)
    const fmt = d => d.toISOString().slice(0,10).replace(/-/g,'')
    const p = new URLSearchParams({ serviceKey: SERVICE_KEY, pageNo: 1, numOfRows: 1000, _type: 'json', bgnde: fmt(start), endde: fmt(end) })
    fetch(`/api/1543061/abandonmentPublicService_v2/abandonmentPublic_v2?${p}`)
      .then(r => r.json()).then(data => {
        const items = data?.response?.body?.items?.item
        const list = Array.isArray(items) ? items : items ? [items] : []
        try { sessionStorage.setItem('pawse_rescued_v2', JSON.stringify({ ts: Date.now(), data: list.filter(a => a.popfile1) })) } catch {}
      }).catch(() => {})
  } else if (type === 'loss') {
    const cached = (() => { try { return JSON.parse(sessionStorage.getItem('pawse_loss_v2') || 'null') } catch { return null } })()
    if (cached && Date.now() - cached.ts < CACHE_TTL) return
    const today = new Date(), past = new Date()
    past.setMonth(past.getMonth() - 6)
    const fmt = d => d.toISOString().slice(0,10).replace(/-/g,'')
    const p = new URLSearchParams({ serviceKey: SERVICE_KEY, pageNo: 1, numOfRows: 1000, _type: 'json', bgnde: fmt(past), endde: fmt(today) })
    fetch(`/api/1543061/lossInfoService/lossInfo?${p}`)
      .then(r => r.json()).then(data => {
        const items = data?.response?.body?.items?.item
        const list = Array.isArray(items) ? items : items ? [items] : []
        try { sessionStorage.setItem('pawse_loss_v2', JSON.stringify({ ts: Date.now(), data: list.filter(a => a.popfile) })) } catch {}
      }).catch(() => {})
  }
}

function App() {
  const navigate = useNavigate()
  const [exploreOpen, setExploreOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const goTo = (path) => { navigate(path); setMobileOpen(false); setExploreOpen(false) }

  return (
    <>
      <nav className="navbar">
        <div className="nav-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="paw" className="paw-img" />
          <span className="brand-name">PAWSE</span>
        </div>
        <div className="nav-actions">
          <button className="nav-text-btn" onClick={() => navigate('/about')}>ABOUT</button>
          <div
            className="nav-explore-wrap"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button className="nav-text-btn" onClick={() => setExploreOpen(o => !o)}>EXPLORE</button>
            {exploreOpen && (
              <div className="explore-dropdown">
                <div className="explore-dropdown-inner">
                  {EXPLORE_ITEMS.map(item => (
                    <div key={item.path} className="explore-item" onClick={() => { navigate(item.path); setExploreOpen(false) }}>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button className="btn-report" onClick={() => navigate('/report')}>제보하기 ↗</button>
        </div>
        <button className="hamburger-btn" onClick={() => setMobileOpen(o => !o)} aria-label="메뉴">
          {mobileOpen
            ? <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><line x1="4" y1="4" x2="18" y2="18" stroke="#333" strokeWidth="2.2" strokeLinecap="round"/><line x1="18" y1="4" x2="4" y2="18" stroke="#333" strokeWidth="2.2" strokeLinecap="round"/></svg>
            : <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><line x1="3" y1="6" x2="19" y2="6" stroke="#333" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="11" x2="19" y2="11" stroke="#333" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="16" x2="19" y2="16" stroke="#333" strokeWidth="2" strokeLinecap="round"/></svg>
          }
        </button>
      </nav>

      {mobileOpen && (
        <>
          <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />
          <div className="mobile-menu">
            {NAV_MENU.map(item => (
              <div key={item.path} className="mobile-menu-item" onClick={() => goTo(item.path)}>
                {item.label}
              </div>
            ))}
          </div>
        </>
      )}


      <section className="hero">
        <div className="hero-left">
          <h1>
            <span>Pause for Paws</span>
          </h1>
          <p className="hero-desc">동물을 위한 작은 마음이 세상을 바꾸는 시작이 될 수 있도록.<br />PAWSE는 입양을 기다리는 동물과 새로운 가족을 연결하고, 봉사와 후원을 통해 더 많은 생명에게 따뜻한 손길이 닿을 수 있도록 돕습니다.</p>
          <p className="hero-quote">Every paw deserves a chance. Every kindness makes a difference.</p>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=460&fit=crop"
            alt="Adoptable pet"
          />
        </div>
      </section>

      <section className="cards-section">
        <div className="card" onMouseEnter={() => prefetch('rescued')}>
          <div className="card-icon-wrap adopt">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="white"/>
            </svg>
          </div>
          <h3>Adopt</h3>
          <p>전국 보호소의 유기동물을 만나보세요. 새 가족이 될 아이들이 기다리고 있어요.</p>
          <span className="card-link" onClick={() => navigate('/adopt')}>입양 동물 보기 →</span>
        </div>

        <div className="card" onMouseEnter={() => prefetch('loss')}>
          <div className="card-icon-wrap find">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="white"/>
            </svg>
          </div>
          <h3>Find</h3>
          <p>잃어버린 반려동물을 찾고 있나요? 신고된 분실 동물 정보를 확인해보세요.</p>
          <span className="card-link" onClick={() => navigate('/find')}>분실동물 검색 →</span>
        </div>

        <div className="card">
          <div className="card-icon-wrap foster">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="white"/>
            </svg>
          </div>
          <h3>Volunteer</h3>
          <p>보호소 봉사, 임시 보호, 교육 등 다양한 방법으로 동물들을 도울 수 있어요.</p>
          <span className="card-link" onClick={() => navigate('/volunteer')}>봉사 신청하기 →</span>
        </div>

        <div className="card">
          <div className="card-icon-wrap donate">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m11 17 2 2a1 1 0 1 0 3-3"/>
              <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/>
              <path d="m21 3 1 11h-2"/>
              <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/>
              <path d="M3 4h8"/>
            </svg>
          </div>
          <h3>Donate</h3>
          <p>작은 후원이 많은 동물들에게 큰 힘이 됩니다. 나에게 맞는 후원 방법을 찾아보세요.</p>
          <span className="card-link" onClick={() => navigate('/donate')}>후원 방법 보기 →</span>
        </div>
      </section>

      <RescueStats />
    </>
  )
}

export default App
