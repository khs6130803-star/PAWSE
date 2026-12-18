import { useEffect, useState, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './Animals.css'
import './SearchFilter.css'

const SERVICE_KEY = 'f61d2ae78e929d06835924c1bba234545768f2b670d9fd3848058a7adef8c0a6'
const SEX = { M: '수컷', F: '암컷', Q: '미상' }

function getYear(ageStr) {
  const m = String(ageStr ?? '').match(/(\d{4})/)
  return m ? parseInt(m[1]) : null
}

function getAgeGroup(ageStr) {
  const y = getYear(ageStr)
  if (!y) return null
  const age = new Date().getFullYear() - y
  if (age < 1) return '1살 미만'
  if (age <= 3) return '1-3살'
  if (age <= 7) return '3-7살'
  return '7살 이상'
}

function getSido(str) {
  return String(str ?? '').split(' ')[0] || null
}

const PAGE_SIZE = 12

export default function RescuedAnimals() {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const region   = searchParams.get('region')   ?? '전체'
  const kind     = searchParams.get('kind')     ?? '전체'
  const sex      = searchParams.get('sex')      ?? '전체'
  const ageGroup = searchParams.get('ageGroup') ?? '전체'
  const status   = searchParams.get('status')   ?? '전체'
  const page     = parseInt(searchParams.get('page') ?? '1')

  const setFilter = (key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.set(key, value)
      next.set('page', '1')
      return next
    }, { replace: true })
  }

  const setPage = (p) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.set('page', String(typeof p === 'function' ? p(page) : p))
      return next
    }, { replace: true })
  }

  useEffect(() => {
    const CACHE_KEY = 'pawse_rescued_v2'
    const CACHE_TTL = 10 * 60 * 1000 // 10분

    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
      if (cached && Date.now() - cached.ts < CACHE_TTL) {
        setAnimals(cached.data)
        setLoading(false)
        return
      }
    } catch {}

    let cancelled = false
    const end = new Date()
    const start = new Date()
    start.setMonth(start.getMonth() - 6)
    const fmt = d => d.toISOString().slice(0,10).replace(/-/g,'')

    const params = new URLSearchParams({
      serviceKey: SERVICE_KEY,
      pageNo: 1,
      numOfRows: 1000,
      _type: 'json',
      bgnde: fmt(start),
      endde: fmt(end),
    })

    fetch(`/api/1543061/abandonmentPublicService_v2/abandonmentPublic_v2?${params}`)
      .then(res => res.json())
      .then(data => {
        if (cancelled) return
        const items = data?.response?.body?.items?.item
        const list = Array.isArray(items) ? items : items ? [items] : []
        const filtered = list.filter(a => a.popfile1)
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: filtered })) } catch {}
        setAnimals(filtered)
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError('데이터를 불러오지 못했습니다.')
        setLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  const regions = useMemo(() => {
    const set = new Set(animals.map(a => getSido(a.orgNm)).filter(Boolean))
    return ['전체', ...Array.from(set).sort()]
  }, [animals])

  const filtered = useMemo(() => {
    return animals
      .filter(a => region === '전체' || getSido(a.orgNm) === region)
      .filter(a => {
        if (kind === '전체') return true
        const nm = String(a.upKindNm ?? a.kindCd ?? '')
        if (kind === '개') return nm.includes('개')
        if (kind === '고양이') return nm.includes('고양이')
        return !nm.includes('개') && !nm.includes('고양이')
      })
      .filter(a => sex === '전체' || (sex === '수컷' ? a.sexCd === 'M' : a.sexCd === 'F'))
      .filter(a => ageGroup === '전체' || getAgeGroup(a.age) === ageGroup)
      .filter(a => {
        if (status === '전체') return true
        const s = String(a.processState ?? '')
        if (status === '보호중') return s === '보호중' || s === ''
        if (status === '종료') return s.startsWith('종료')
        return true
      })
      .sort((a, b) => String(b.happenDt ?? '').localeCompare(String(a.happenDt ?? '')))
  }, [animals, region, kind, sex, ageGroup])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = useMemo(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page])

  if (loading) return (
    <section className="animals-section">
      <div className="animals-header">
        <h2>입양 대기 중인 아이들</h2>
        <p>공공데이터 기반 실시간 보호동물 정보입니다.</p>
      </div>
      <div className="animals-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div className="animal-card skeleton-card" key={i}>
            <div className="skeleton skeleton-img" />
            <div className="animal-info">
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
  if (error)   return <div className="animals-status">{error}</div>

  return (
    <section className="animals-section">
      <div className="animals-header">
        <h2>입양 대기 중인 아이들</h2>
        <p>공공데이터 기반 실시간 보호동물 정보입니다. · <strong>{filtered.length}마리</strong></p>
      </div>

      <div className="search-filters">
        <div className="filter-wrap">
          <span className="filter-label">지역</span>
          <select value={region} onChange={e => setFilter('region', e.target.value)}>
            {regions.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div className="filter-wrap">
          <span className="filter-label">종류</span>
          <select value={kind} onChange={e => setFilter('kind', e.target.value)}>
            {['전체', '개', '고양이', '기타'].map(k => <option key={k}>{k}</option>)}
          </select>
        </div>
        <div className="filter-wrap">
          <span className="filter-label">성별</span>
          <select value={sex} onChange={e => setFilter('sex', e.target.value)}>
            {['전체', '수컷', '암컷'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="filter-wrap">
          <span className="filter-label">나이</span>
          <select value={ageGroup} onChange={e => setFilter('ageGroup', e.target.value)}>
            {['전체', '1살 미만', '1-3살', '3-7살', '7살 이상'].map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div className="filter-wrap">
          <span className="filter-label">상태</span>
          <select value={status} onChange={e => setFilter('status', e.target.value)}>
            {['전체', '보호중', '종료'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <button className="filter-reset" onClick={() => setSearchParams({}, { replace: true })}>초기화</button>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🐾</div>
          <p>조건에 맞는 동물이 없어요.</p>
          <span>필터를 변경해보세요.</span>
        </div>
      ) : (
        <>
          <div className="animals-grid">
            {paged.map((a, i) => (
              <div
                className="animal-card"
                key={a.desertionNo ?? i}
                onClick={() => navigate(`/rescue/${a.desertionNo}`, { state: a })}
                style={{ cursor: 'pointer' }}
              >
                <div className="animal-img-wrap">
                  <img src={a.popfile1} alt={a.kindNm} onError={e => { e.target.style.display = 'none' }} />
                  <span className="animal-state" style={{ background: '#6b7c42' }}>{a.processState ?? '보호중'}</span>
                </div>
                <div className="animal-info">
                  <h3>{a.kindNm ?? '종 미상'}</h3>
                  <div className="animal-meta">
                    <span>{SEX[a.sexCd] ?? '미상'}</span>
                    {a.age && <><span>·</span><span>{a.age}</span></>}
                    {a.weight && <><span>·</span><span>{a.weight}</span></>}
                  </div>
                  <p className="animal-shelter">📍 {a.careNm ?? '-'}</p>
                  <p className="animal-shelter">📅 구조일: {a.happenDt ?? '-'}</p>
                  {a.specialMark && <p className="animal-special">✏️ {a.specialMark}</p>}
                  <span className="animal-btn" style={{ display: 'block', textAlign: 'center', marginTop: 12, background: '#6b7c42', color: '#fff', padding: '9px 0', borderRadius: 8, fontSize: 13 }}>
                    자세히 보기
                  </span>
                </div>
                <button className="animal-mobile-btn">자세히보기</button>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="shelter-pagination">
              <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&#8249;</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 2)
                .reduce((acc, n, idx, arr) => {
                  if (idx > 0 && n - arr[idx - 1] > 1) acc.push('…')
                  acc.push(n)
                  return acc
                }, [])
                .map((n, i) => n === '…'
                  ? <span key={`e${i}`} className="page-ellipsis">…</span>
                  : <button key={n} className={`page-btn${page === n ? ' active' : ''}`} onClick={() => setPage(n)}>{n}</button>
                )}
              <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>&#8250;</button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
