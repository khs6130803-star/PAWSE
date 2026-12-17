import { useEffect, useState } from 'react'
import './RescueStats.css'

const SERVICE_KEY = 'f61d2ae78e929d06835924c1bba234545768f2b670d9fd3848058a7adef8c0a6'
const YEARS_TO_TRY = [2026, 2025, 2024]

export default function RescueStats() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)
  const [displayYear, setDisplayYear] = useState(null)

  useEffect(() => {
    let cancelled = false

    const tryFetch = async () => {
      for (const year of YEARS_TO_TRY) {
        if (cancelled) return
        const params = new URLSearchParams({
          serviceKey: SERVICE_KEY,
          _type: 'json',
          year,
        })
        try {
          const res = await fetch(`/api/1543061/rescueAnimalStatsService/rescueAnimalStats?${params}`)
          const data = await res.json()
          console.log(`통계 ${year}년:`, data)
          const items = data?.response?.body?.items?.item
          const list = Array.isArray(items) ? items : items ? [items] : []
          if (list.length > 0) {
            if (!cancelled) {
              setStats(list)
              setDisplayYear(year)
              setLoading(false)
            }
            return
          }
        } catch (e) {
          console.error(`${year}년 실패:`, e)
        }
      }
      if (!cancelled) setLoading(false)
    }

    tryFetch()
    return () => { cancelled = true }
  }, [])

  if (loading || stats.length === 0) return null

  const total = stats.reduce((acc, s) => ({
    rescueCnt: acc.rescueCnt + (Number(s.rescueCnt) || 0),
    adoptionCnt: acc.adoptionCnt + (Number(s.adoptionCnt) || 0),
    returnCnt: acc.returnCnt + (Number(s.returnCnt) || 0),
    naturalDeathCnt: acc.naturalDeathCnt + (Number(s.naturalDeathCnt) || 0),
  }), { rescueCnt: 0, adoptionCnt: 0, returnCnt: 0, naturalDeathCnt: 0 })

  return (
    <section className="rescue-stats">
      <div className="rescue-stats-inner">
        <h2>{displayYear}년 구조동물 현황</h2>
        <p>공공데이터 기반 전국 구조동물 통계입니다.</p>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-num">{total.rescueCnt.toLocaleString()}</div>
            <div className="stat-label">구조된 동물</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">{total.adoptionCnt.toLocaleString()}</div>
            <div className="stat-label">입양된 동물</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">{total.returnCnt.toLocaleString()}</div>
            <div className="stat-label">반환된 동물</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">{total.naturalDeathCnt.toLocaleString()}</div>
            <div className="stat-label">자연사</div>
          </div>
        </div>
      </div>
    </section>
  )
}
