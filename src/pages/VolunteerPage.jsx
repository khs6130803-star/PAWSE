import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './VolunteerPage.css'

const SERVICE_KEY = 'f61d2ae78e929d06835924c1bba234545768f2b670d9fd3848058a7adef8c0a6'
const ANIMAL_KEYWORDS = ['동물', '유기', '보호소', '반려', '강아지', '고양이', '입양센터']
const EXCLUDE_KEYWORDS = ['동물원', '동물농장', '동물체험', '법률구조']

const SIDO_MAP = {
  6110000: '서울', 6260000: '부산', 6270000: '대구', 6280000: '인천',
  6290000: '광주', 6300000: '대전', 6310000: '울산', 6410000: '경기',
  6420000: '강원', 6430000: '충북', 6440000: '충남', 6450000: '전북',
  6460000: '전남', 6470000: '경북', 6480000: '경남', 6500000: '제주',
  6530000: '세종',
}

const STATUS_MAP = { 1: '모집예정', 2: '모집 중', 3: '모집완료' }
const STATUS_COLOR = { 1: '#f0a500', 2: '#6b7c42', 3: '#aaa' }


const ORGS = [
  {
    name: '동물권행동 카라', region: '서울·전국',
    types: ['동물 돌봄', '입양 행사', '캠페인'],
    desc: '국내 대표 동물권 단체. 보호소 봉사, 행사 운영, 캠페인 등 다양한 프로그램을 운영합니다.',
    url: 'https://www.ekara.org', minAge: '만 18세 이상', emoji: '🧡',
  },
  {
    name: '동물자유연대', region: '서울·전국',
    types: ['구조 지원', '동물 돌봄', '캠페인'],
    desc: '동물 복지와 유기동물 구조 보호 봉사를 연결하는 단체입니다.',
    url: 'https://www.animals.or.kr', minAge: '만 18세 이상', emoji: '🌿',
  },
  {
    name: '동물권단체 케어', region: '전국',
    types: ['동물 돌봄', '임시보호', '구조 지원'],
    desc: '유기동물 구조·치료·입양을 전문으로 하는 단체. 임시보호 봉사자를 모집합니다.',
    url: 'https://animalrights.or.kr', minAge: '만 18세 이상', emoji: '🐾',
  },
  {
    name: '나비야사랑해', region: '전국',
    types: ['동물 돌봄', '임시보호'],
    desc: '유기묘 구조 및 입양 전문 단체. 고양이 임시보호 및 돌봄 봉사자를 모집합니다.',
    url: 'https://nabiya.org', minAge: '만 18세 이상', emoji: '🐱',
  },
]

function isAnimalRelated(title) {
  if (EXCLUDE_KEYWORDS.some(k => title.includes(k))) return false
  return ANIMAL_KEYWORDS.some(k => title.includes(k))
}

function fmtDate(d) {
  const s = String(d)
  return s.length === 8 ? `${s.slice(0,4)}.${s.slice(4,6)}.${s.slice(6,8)}` : s
}

export default function VolunteerPage() {
  const navigate = useNavigate()
  const [liveItems, setLiveItems] = useState([])
  const [liveLoading, setLiveLoading] = useState(true)
  const [liveError, setLiveError] = useState(null)
  const [statusFilter, setStatusFilter] = useState('전체')
  const [regionFilter, setRegionFilter] = useState('전체')
  const [searchQuery, setSearchQuery] = useState('')
  const [livePage, setLivePage] = useState(1)
  const LIVE_PAGE_SIZE = 9

  useEffect(() => {
    const fetchPage = (pageNo) =>
      fetch(`/api/1741000/volunteerPartcptnService/getVltrSearchWordList?${new URLSearchParams({
        serviceKey: SERVICE_KEY, pageNo, numOfRows: 1000, _type: 'json',
      })}`)
      .then(r => r.json())
      .then(d => {
        const items = d?.response?.body?.items?.item
        return Array.isArray(items) ? items : items ? [items] : []
      })

    Promise.all([fetchPage(1), fetchPage(2), fetchPage(3), fetchPage(4), fetchPage(5)])
      .then(pages => {
        const all = pages.flat()
        const animal = all.filter(a => isAnimalRelated(a.progrmSj ?? ''))
        const seen = new Set()
        const deduped = animal.filter(a => {
          if (seen.has(a.progrmRegistNo)) return false
          seen.add(a.progrmRegistNo)
          return true
        })
        deduped.sort((a, b) => (b.progrmSttusSe === 2 ? 1 : 0) - (a.progrmSttusSe === 2 ? 1 : 0))
        setLiveItems(deduped)
        setLiveLoading(false)
      })
      .catch(() => { setLiveError('데이터를 불러오지 못했습니다.'); setLiveLoading(false) })
  }, [])

  const regions = useMemo(() => {
    const set = new Set(liveItems.map(a => SIDO_MAP[a.sidoCd]).filter(Boolean))
    return ['전체', ...Array.from(set).sort()]
  }, [liveItems])

  const filtered = useMemo(() => {
    return liveItems
      .filter(a => statusFilter === '전체' || (statusFilter === '모집 중' ? a.progrmSttusSe === 2 : a.progrmSttusSe !== 2))
      .filter(a => regionFilter === '전체' || SIDO_MAP[a.sidoCd] === regionFilter)
      .filter(a => !searchQuery.trim() || a.progrmSj.includes(searchQuery.trim()) || a.nanmmbyNm.includes(searchQuery.trim()) || a.actPlace.includes(searchQuery.trim()))
  }, [liveItems, statusFilter, regionFilter])

  const totalPages = Math.ceil(filtered.length / LIVE_PAGE_SIZE)
  const paged = useMemo(() => filtered.slice((livePage - 1) * LIVE_PAGE_SIZE, livePage * LIVE_PAGE_SIZE), [filtered, livePage])

  return (
    <div className="vol-page">
      <header className="vol-header">
        <div className="vol-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" />
          <span>PAWSE</span>
        </div>
        <button className="vol-back-btn" onClick={() => navigate(-1)}>← 돌아가기</button>
      </header>

      <div className="vol-hero">
        <img
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1400&h=340&fit=crop"
          alt="봉사활동"
          className="vol-hero-img"
        />
        <div className="vol-hero-overlay">
          <span className="vol-hero-tag">봉사활동 찾기</span>
          <h1>From Caring to Doing</h1>
          <p>당신의 따뜻한 마음이 실제 도움이 될 수 있도록, PAWSE가 연결합니다.</p>
          <div className="vol-nav-pills">
            <a href="#live">실시간 동물봉사 활동</a>
            <a href="#orgs">동물보호단체 직접 봉사</a>
          </div>
        </div>
      </div>

      <div className="vol-container">

        {/* 1365 실시간 동물봉사 */}
        <section className="vol-section" id="live">
          <div className="vol-section-header">
            <h2>실시간 동물봉사 활동</h2>
            <p>
              {liveLoading
                ? '1365 공공데이터에서 동물 관련 봉사활동을 불러오는 중...'
                : liveError
                ? liveError
                : `현재 1365 자원봉사포털에서 ${liveItems.length}개의 동물 관련 봉사활동을 찾았어요. 모집 중인 활동을 우선 표시합니다.`
              }
            </p>
          </div>

          {!liveLoading && !liveError && (
            <>
              <div className="vol-live-filters">
                <input
                  className="vol-search-input"
                  type="text"
                  placeholder="활동명, 기관, 장소로 검색..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setLivePage(1) }}
                />
                <div className="vol-filter-chips">
                  {['전체', '모집 중', '모집완료'].map(s => (
                    <button key={s} className={`vol-chip${statusFilter === s ? ' active' : ''}`}
                      onClick={() => { setStatusFilter(s); setLivePage(1) }}>{s}</button>
                  ))}
                </div>
                <div className="vol-filter-chips">
                  {regions.map(r => (
                    <button key={r} className={`vol-chip${regionFilter === r ? ' active' : ''}`}
                      onClick={() => { setRegionFilter(r); setLivePage(1) }}>{r}</button>
                  ))}
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="vol-no-results"><p>🐾 해당 조건의 봉사활동이 없어요.</p></div>
              ) : (
                <>
                  <div className="vol-live-grid">
                    {paged.map(a => {
                      const status = STATUS_MAP[a.progrmSttusSe] ?? '알수없음'
                      const color = STATUS_COLOR[a.progrmSttusSe] ?? '#aaa'
                      const region = SIDO_MAP[a.sidoCd] ?? ''
                      return (
                        <div className="vol-live-card" key={a.progrmRegistNo}>
                          <div className="vol-live-top">
                            <span className="vol-status-badge" style={{ background: color }}>{status}</span>
                            {region && <span className="vol-region-badge">{region}</span>}
                          </div>
                          <h3 className="vol-live-title">{a.progrmSj}</h3>
                          <div className="vol-live-meta">
                            <span>🏢 {a.nanmmbyNm}</span>
                            <span>📍 {a.actPlace}</span>
                            <span>📅 {fmtDate(a.progrmBgnde)} ~ {fmtDate(a.progrmEndde)}</span>
                            <span>📋 모집: {fmtDate(a.noticeBgnde)} ~ {fmtDate(a.noticeEndde)}</span>
                            <span>🕐 {a.actBeginTm}:00 ~ {a.actEndTm}:00</span>
                            <span>
                              {a.adultPosblAt === 'Y' ? '✅ 성인 가능' : '❌ 성인 불가'}
                              {' · '}
                              {a.yngbgsPosblAt === 'Y' ? '✅ 청소년 가능' : '❌ 청소년 불가'}
                            </span>
                          </div>
                          <a href={a.url} target="_blank" rel="noreferrer" className="vol-live-btn">
                            1365 공식 신청 페이지 →
                          </a>
                        </div>
                      )
                    })}
                  </div>

                  {totalPages > 1 && (
                    <div className="shelter-pagination">
                      <button className="page-btn" onClick={() => setLivePage(p => Math.max(1, p - 1))} disabled={livePage === 1}>&#8249;</button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(n => n === 1 || n === totalPages || Math.abs(n - livePage) <= 2)
                        .reduce((acc, n, idx, arr) => {
                          if (idx > 0 && n - arr[idx - 1] > 1) acc.push('…')
                          acc.push(n)
                          return acc
                        }, [])
                        .map((n, i) => n === '…'
                          ? <span key={`e${i}`} className="page-ellipsis">…</span>
                          : <button key={n} className={`page-btn${livePage === n ? ' active' : ''}`} onClick={() => setLivePage(n)}>{n}</button>
                        )}
                      <button className="page-btn" onClick={() => setLivePage(p => Math.min(totalPages, p + 1))} disabled={livePage === totalPages}>&#8250;</button>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {liveLoading && (
            <div className="vol-loading">
              <div className="vol-loading-spinner" />
              <p>1365에서 동물 관련 봉사활동을 불러오는 중이에요...</p>
            </div>
          )}
        </section>

        {/* 단체별 봉사활동 */}
        <section className="vol-section" id="orgs">
          <div className="vol-section-header">
            <h2>동물보호단체 직접 봉사</h2>
            <p>각 단체의 공식 페이지에서 현재 모집 중인 봉사 프로그램을 확인하세요.</p>
          </div>
          <div className="vol-org-grid">
            {ORGS.map(o => (
              <div className="vol-org-card" key={o.name}>
                <div className="vol-org-top">
                  <span className="vol-org-emoji">{o.emoji}</span>
                  <div>
                    <h3>{o.name}</h3>
                    <span className="vol-org-region">📍 {o.region}</span>
                  </div>
                </div>
                <p className="vol-org-desc">{o.desc}</p>
                <div className="vol-org-types">
                  {o.types.map(t => <span key={t} className="vol-type-tag">{t}</span>)}
                </div>
                <div className="vol-org-info"><span>👤 {o.minAge}</span></div>
                <p className="vol-org-note">ℹ️ 상세 모집 일정·조건은 공식 홈페이지에서 확인하세요.</p>
                <a href={o.url} target="_blank" rel="noreferrer" className="vol-org-btn">공식 봉사 신청 페이지 →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="vol-register-banner">
          <div className="vol-register-content">
            <span className="vol-register-emoji">🏢</span>
            <div>
              <h3>보호소·단체 관계자이신가요?</h3>
              <p>PAWSE에 봉사활동 모집 정보를 직접 등록하는 기능을 준비 중이에요. 제휴 문의는 하단 문의하기 버튼을 이용해주세요.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
