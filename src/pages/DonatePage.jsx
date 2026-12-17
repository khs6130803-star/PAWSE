import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './DonatePage.css'


const officialLinks = [
  {
    name: '카카오같이가치',
    desc: '카카오 공식 모금 플랫폼. 동물보호 단체 모금함 다수 운영 중.',
    url: 'https://together.kakao.com',
    color: '#FEE500',
    textColor: '#3C1E1E',
    logo: '🟡',
  },
  {
    name: '네이버 해피빈',
    desc: '네이버 공식 기부 플랫폼. 콩을 모아 원하는 단체에 기부.',
    url: 'https://happybean.naver.com',
    color: '#03C75A',
    textColor: '#fff',
    logo: '🟢',
  },
  {
    name: '동물자유연대',
    desc: '국내 대표 동물권 단체. 정기/일시 후원 가능.',
    url: 'https://www.animals.or.kr',
    color: '#6b7c42',
    textColor: '#fff',
    logo: '🐾',
  },
  {
    name: '유기동물입양센터 (카라)',
    desc: '동물권행동 카라 공식 후원 페이지.',
    url: 'https://www.ekara.org',
    color: '#e07b54',
    textColor: '#fff',
    logo: '🧡',
  },
  {
    name: '동물권단체 케어',
    desc: '유기동물 구조·치료·입양을 전문으로 하는 동물권 단체.',
    url: 'https://animalrights.or.kr/',
    color: '#4a90d9',
    textColor: '#fff',
    logo: '🐾',
  },
  {
    name: '나비야사랑해',
    desc: '유기묘 구조 및 입양 전문 단체. 고양이를 위한 후원에 참여하세요.',
    url: 'https://nabiya.org/',
    color: '#f0a500',
    textColor: '#fff',
    logo: '🐱',
  },
  {
    name: '동물자유연대',
    desc: '국내 최대 동물보호 단체. 공장식 축산 반대, 유기동물 보호 활동.',
    url: 'https://animals.or.kr',
    color: '#2e7d32',
    textColor: '#fff',
    logo: '🌿',
  },
]

const quiz = [
  {
    q: '어떤 방식으로 도움을 주고 싶나요?',
    options: [
      { label: '💰 금전적으로 후원하고 싶어요', scores: { hope: 2 } },
      { label: '📦 사료나 생활용품을 보내고 싶어요', scores: { caring: 2 } },
      { label: '🐾 특정 동물을 지속적으로 돕고 싶어요', scores: { loyal: 2 } },
      { label: '🏠 도움이 필요한 보호소를 지원하고 싶어요', scores: { hope: 1, emergency: 1 } },
      { label: '🤔 아직 잘 모르겠어요', scores: { caring: 1 } },
    ],
  },
  {
    q: '어떤 대상에게 가장 마음이 가나요?',
    options: [
      { label: '🐶 어린 강아지와 고양이', scores: { caring: 1, loyal: 1 } },
      { label: '🐾 노령 동물', scores: { loyal: 2 } },
      { label: '🏥 아프거나 치료가 필요한 동물', scores: { emergency: 2 } },
      { label: '🆘 유기·구조 동물 전체', scores: { emergency: 1, hope: 1 } },
      { label: '🏠 동물보호소와 구조단체', scores: { hope: 2 } },
    ],
  },
  {
    q: '어떤 종류의 도움을 주고 싶나요?',
    options: [
      { label: '📦 당장 필요한 물품 지원', scores: { caring: 2 } },
      { label: '💊 치료비와 의료 지원', scores: { emergency: 2 } },
      { label: '🏢 보호소 운영 지원', scores: { hope: 2 } },
      { label: '🚨 구조 활동 지원', scores: { emergency: 2 } },
      { label: '🤝 장기적인 보호와 돌봄 지원', scores: { loyal: 2 } },
    ],
  },
  {
    q: '어떤 방식이 가장 편한가요?',
    options: [
      { label: '🎁 한 번 마음을 전하고 싶어요', scores: { hope: 2 } },
      { label: '💳 매달 꾸준히 후원하고 싶어요', scores: { loyal: 2 } },
      { label: '🛒 필요한 물품을 직접 골라 보내고 싶어요', scores: { caring: 2 } },
      { label: '📢 특정 캠페인에 참여하고 싶어요', scores: { hope: 1, emergency: 1 } },
      { label: '🔍 공식 기관의 안내를 보고 결정하고 싶어요', scores: { hope: 2 } },
    ],
  },
  {
    q: '어떤 지역을 지원하고 싶나요?',
    options: [
      { label: '📍 내가 거주하는 지역', scores: { caring: 2 } },
      { label: '🗺️ 특정 지역', scores: { caring: 1, loyal: 1 } },
      { label: '🌏 지역에 상관없이 도움이 필요한 곳', scores: { emergency: 2 } },
      { label: '🇰🇷 전국의 동물보호소', scores: { hope: 1, loyal: 1 } },
    ],
  },
  {
    q: '기부할 때 가장 중요하게 생각하는 것은?',
    options: [
      { label: '🎯 실제로 도움이 필요한 곳인지', scores: { emergency: 2 } },
      { label: '📊 기부금이나 물품이 어떻게 사용되는지', scores: { hope: 2 } },
      { label: '✅ 기관이 믿을 만한 곳인지', scores: { loyal: 2 } },
      { label: '🔄 지속적으로 도움을 줄 수 있는지', scores: { loyal: 2 } },
      { label: '🐾 동물에게 직접적인 도움이 되는지', scores: { caring: 1, emergency: 1 } },
    ],
  },
]

const quizResults = {
  caring: {
    type: 'The Caring Giver',
    emoji: '🎁',
    tag: 'SUPPLY DONATION',
    subtitle: '필요한 곳에 실질적인 도움을 전하는 나눔형',
    why: '당신은 직접적이고 눈에 보이는 방식으로 동물을 돕고 싶어 해요. 사료 한 봉지, 담요 한 장이 보호소 동물들에게 얼마나 큰 의미인지 본능적으로 알고 있는 타입이에요.',
    activities: ['보호소 필요 물품 기부', '사료 및 생활용품 지원', '물품 후원 캠페인 참여'],
    howToHelp: [
      { label: '보호소 프로필에서 연락처 확인 후 직접 발송', link: '#shelters' },
      { label: '나비야사랑해 — 고양이 용품 후원', link: 'https://nabiya.org/' },
      { label: '동물자유연대 — 물품 후원 안내', link: 'https://animals.or.kr' },
    ],
  },
  hope: {
    type: 'The Hope Maker',
    emoji: '💛',
    tag: 'FINANCIAL DONATION',
    subtitle: '신뢰할 수 있는 기관을 통해 체계적으로 도움을 주는 후원형',
    why: '당신은 기부의 투명성과 효과를 중요하게 생각해요. 믿을 수 있는 플랫폼을 통해 도움이 필요한 곳에 정확히 전달되길 원하는 신중한 타입이에요.',
    activities: ['공식 플랫폼을 통한 금전 후원', '캠페인 참여', '보호소 운영비 지원'],
    howToHelp: [
      { label: '카카오같이가치 — 동물보호 모금함', link: 'https://together.kakao.com' },
      { label: '네이버 해피빈 — 콩으로 기부하기', link: 'https://happybean.naver.com' },
      { label: '동물자유연대 공식 후원', link: 'https://animals.or.kr' },
    ],
  },
  loyal: {
    type: 'The Loyal Supporter',
    emoji: '🤝',
    tag: 'REGULAR SPONSORSHIP',
    subtitle: '꾸준하고 지속적인 관계를 중시하는 정기 후원형',
    why: '당신은 한 번의 도움보다 꾸준한 관계를 소중히 여겨요. 특정 동물이나 보호소와 오랫동안 함께하며 실질적인 변화를 만들고 싶은 타입이에요.',
    activities: ['월정기 후원 신청', '동물 결연 프로그램 참여', '보호소 장기 파트너십'],
    howToHelp: [
      { label: '카라 — 동물 결연 및 정기 후원', link: 'https://www.ekara.org' },
      { label: '동물권단체 케어 — 정기 후원', link: 'https://animalrights.or.kr/' },
      { label: '동물자유연대 — 월정기 후원', link: 'https://animals.or.kr' },
    ],
  },
  emergency: {
    type: 'The Emergency Helper',
    emoji: '🚨',
    tag: 'RESCUE SUPPORT',
    subtitle: '긴급하고 위급한 상황의 동물을 가장 먼저 돕는 구조 지원형',
    why: '당신은 지금 이 순간 가장 힘든 처지에 있는 동물에게 먼저 손을 내밀어요. 구조 현장의 긴급함을 외면하지 못하는 따뜻하고 행동하는 타입이에요.',
    activities: ['긴급 구조비 후원', '의료비 모금 참여', '구조 단체 후원'],
    howToHelp: [
      { label: '동물권단체 케어 — 긴급 구조 후원', link: 'https://animalrights.or.kr/' },
      { label: '카라 — 구조 활동 후원', link: 'https://www.ekara.org' },
      { label: '나비야사랑해 — 긴급 의료비 후원', link: 'https://nabiya.org/' },
    ],
  },
}

function calcResult(answers) {
  const scores = { caring: 0, hope: 0, loyal: 0, emergency: 0 }
  answers.forEach((idx, q) => {
    const opt = quiz[q].options[idx]
    Object.entries(opt.scores).forEach(([k, v]) => { scores[k] += v })
  })
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
}

const SERVICE_KEY = 'f61d2ae78e929d06835924c1bba234545768f2b670d9fd3848058a7adef8c0a6'

function getSido(str) {
  const first = String(str ?? '').split(' ')[0]
  return first.replace(/(특별시|광역시|특별자치시|특별자치도|도)$/, '') || null
}

export default function DonatePage() {
  const navigate = useNavigate()
  const [quizAnswers, setQuizAnswers] = useState([])
  const [quizDone, setQuizDone] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState('전체')
  const [shelterPage, setShelterPage] = useState(1)

  const [shelters, setShelters] = useState([])
  const [shelterLoading, setShelterLoading] = useState(true)
  const [shelterError, setShelterError] = useState(null)
  const SHELTERS_PER_PAGE = 12

  useEffect(() => {
    const end = new Date()
    const start = new Date()
    start.setMonth(start.getMonth() - 3)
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
      .then(r => r.json())
      .then(data => {
        const items = data?.response?.body?.items?.item
        const list = Array.isArray(items) ? items : items ? [items] : []
        // 보호소 이름 기준으로 중복 제거
        const map = new Map()
        list.forEach(a => {
          if (a.careNm && !map.has(a.careNm)) {
            map.set(a.careNm, {
              careNm: a.careNm,
              careAddr: a.careAddr,
              careTel: a.careTel,
              careUrl: a.careUrl,
              saveTrgtAnimal: a.upKindNm,
            })
          }
        })
        setShelters(Array.from(map.values()))
        setShelterLoading(false)
      })
      .catch(err => {
        console.error('shelter fetch error:', err)
        setShelterError('보호소 정보를 불러오지 못했습니다.')
        setShelterLoading(false)
      })
  }, [])

  const regions = useMemo(() => {
    const set = new Set(shelters.map(s => getSido(s.careAddr)).filter(Boolean))
    return ['전체', ...Array.from(set).sort()]
  }, [shelters])

  const filtered = useMemo(() =>
    selectedRegion === '전체' ? shelters : shelters.filter(s => getSido(s.careAddr) === selectedRegion),
    [shelters, selectedRegion]
  )
  const totalPages = Math.ceil(filtered.length / SHELTERS_PER_PAGE)
  const pagedShelters = filtered.slice((shelterPage - 1) * SHELTERS_PER_PAGE, shelterPage * SHELTERS_PER_PAGE)

  return (
    <div className="donate-page">
      <header className="donate-header">
        <div className="donate-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" />
          <span>PAWSE</span>
        </div>
        <button onClick={() => navigate(-1)}>← 돌아가기</button>
      </header>

      <div className="donate-hero">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1400&h=340&fit=crop"
          alt="후원하기"
          className="donate-hero-img"
        />
        <div className="donate-hero-overlay">
          <span className="donate-hero-tag">후원하기</span>
          <h1>Every Gift Matters</h1>
          <p>기부 방식, 보호소 현황, 필요 물품까지 — 나에게 맞는 방법으로 도움을 주세요.</p>
          <div className="donate-nav-pills">
            <a href="#quiz">나에게 맞는 기부 찾기</a>
            <a href="#shelters">보호소 프로필</a>
            <a href="#official">공식 후원처</a>
          </div>
        </div>
      </div>

      {/* FIND YOUR WAY TO HELP */}
      <section id="quiz" className="donate-section">
        <div className="donate-section-inner">
          <h2 className="donate-section-title">FIND YOUR WAY TO HELP</h2>
          <p className="donate-section-sub">6가지 질문으로 나에게 딱 맞는 후원 유형을 찾아드려요.</p>

          <div className="quiz-box">
            {quizDone ? (() => {
              const key = calcResult(quizAnswers)
              const r = quizResults[key]
              return (
                <div className="quiz-result">
                  <div className="quiz-result-tag">{r.tag}</div>
                  <div className="quiz-result-emoji">{r.emoji}</div>
                  <strong className="quiz-result-type">{r.type}</strong>
                  <p className="quiz-result-subtitle">{r.subtitle}</p>
                  <div className="quiz-result-section">
                    <h4>✦ Why this matches you</h4>
                    <p>{r.why}</p>
                  </div>
                  <div className="quiz-result-section">
                    <h4>✦ Recommended activities</h4>
                    <ul className="quiz-activity-list">
                      {r.activities.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                  <div className="quiz-result-section">
                    <h4>✦ How to help</h4>
                    <div className="quiz-how-list">
                      {r.howToHelp.map((h, i) => (
                        <a key={i} href={h.link} target={h.link.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="quiz-how-link">
                          {h.label} →
                        </a>
                      ))}
                    </div>
                  </div>
                  <button className="quiz-reset-btn" onClick={() => { setQuizAnswers([]); setQuizDone(false) }}>
                    다시 하기
                  </button>
                </div>
              )
            })() : (
              <>
                <div className="quiz-progress-bar">
                  <div className="quiz-progress-fill" style={{ width: `${(quizAnswers.length / quiz.length) * 100}%` }} />
                </div>
                <div className="quiz-progress">
                  <div className="quiz-step-label">Q{quizAnswers.length + 1} / {quiz.length}</div>
                  <div className="quiz-q">{quiz[quizAnswers.length].q}</div>
                </div>
                <div className="quiz-options">
                  {quiz[quizAnswers.length].options.map((opt, i) => (
                    <button key={i} className="quiz-option-btn"
                      onClick={() => {
                        const next = [...quizAnswers, i]
                        setQuizAnswers(next)
                        if (next.length === quiz.length) setQuizDone(true)
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {quizAnswers.length > 0 && (
                  <button className="quiz-back-btn" onClick={() => setQuizAnswers(a => a.slice(0, -1))}>← 이전</button>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 보호소 프로필 */}
      <section id="shelters" className="donate-section donate-section-alt">
        <div className="donate-section-inner">
          <h2 className="donate-section-title">보호소 프로필</h2>
          <div className="region-filter">
            {regions.map(r => (
              <button
                key={r}
                className={`region-pill ${selectedRegion === r ? 'active' : ''}`}
                onClick={() => { setSelectedRegion(r); setShelterPage(1) }}
              >
                {r}
              </button>
            ))}
          </div>
          {shelterLoading && <p className="shelter-count">보호소 정보 불러오는 중...</p>}
          {shelterError && <p className="shelter-count">{shelterError}</p>}
          {!shelterLoading && !shelterError && (
            <p className="shelter-count">전국 보호소 <strong>{filtered.length}곳</strong> · {shelterPage}/{totalPages || 1} 페이지</p>
          )}
          <div className="shelter-grid">
            {pagedShelters.map((s, i) => (
              <div key={s.careRegNo ?? i} className="shelter-card">
                <div className="shelter-info">
                  {getSido(s.careAddr) && <span className="shelter-region-tag">{getSido(s.careAddr)}</span>}
                  <h3>{s.careNm}</h3>
                  <p className="shelter-desc">📍 {s.careAddr ?? '-'}</p>
                  <div className="shelter-stats">
                    <span>🐾 {s.saveTrgtAnimal ?? '동물 보호'}</span>
                    {s.weekOprStime && <span>🕐 {s.weekOprStime}~{s.weekOprEtime}</span>}
                  </div>
                  <div className="shelter-actions">
                    {s.careUrl && <a href={s.careUrl} target="_blank" rel="noreferrer" className="shelter-btn-donate">홈페이지</a>}
                    <a href={`https://map.kakao.com/?q=${encodeURIComponent(s.careNm)}`} target="_blank" rel="noreferrer" className="shelter-btn-donate">🗺️ 지도</a>
                    {s.careTel && <a href={`tel:${s.careTel}`} className="shelter-btn-call">📞 {s.careTel}</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="shelter-pagination">
              <button className="page-btn" onClick={() => setShelterPage(p => Math.max(1, p - 1))} disabled={shelterPage === 1}>‹ 이전</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`page-btn ${shelterPage === p ? 'active' : ''}`} onClick={() => setShelterPage(p)}>{p}</button>
              ))}
              <button className="page-btn" onClick={() => setShelterPage(p => Math.min(totalPages, p + 1))} disabled={shelterPage === totalPages}>다음 ›</button>
            </div>
          )}
        </div>
      </section>

      {/* 공식 후원처 */}
      <section id="official" className="donate-section donate-section-alt">
        <div className="donate-section-inner">
          <h2 className="donate-section-title">공식 후원처 연결</h2>
          <p className="donate-section-sub">믿을 수 있는 공식 플랫폼을 통해 안전하게 후원하세요.</p>
          <div className="official-grid">
            {officialLinks.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="official-card"
                style={{ '--card-color': link.color, '--card-text': link.textColor }}
              >
                <div className="official-logo">{link.logo}</div>
                <div>
                  <strong>{link.name}</strong>
                  <p>{link.desc}</p>
                </div>
                <span className="official-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
