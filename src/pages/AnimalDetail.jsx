import { useLocation, useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './AnimalDetail.css'

const SEX = { M: '수컷', F: '암컷', Q: '미상' }
const NEUTER = { Y: '중성화 O', N: '중성화 X', U: '미상' }

export default function AnimalDetail() {
  const { state: a } = useLocation()
  const navigate = useNavigate()

  if (!a) {
    return (
      <div className="detail-error">
        <p>동물 정보를 불러올 수 없습니다.</p>
        <button onClick={() => navigate('/')}>홈으로 돌아가기</button>
      </div>
    )
  }

  return (
    <div className="detail-page">
      {/* 헤더 */}
      <header className="detail-header">
        <div className="detail-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" className="detail-logo" />
          <span>PAWSE</span>
        </div>
        <button className="detail-back" onClick={() => navigate(-1)}>← 돌아가기</button>
      </header>

      <main className="detail-main">
        {/* 사진 */}
        <div className="detail-img-wrap">
          {a.popfile
            ? <img src={a.popfile} alt="animal" />
            : <div className="detail-no-img">📷 사진 없음</div>
          }
          <span className="detail-badge">분실신고</span>
        </div>

        {/* 정보 */}
        <div className="detail-info">
          <h1>{a.kindNm ?? a.kindCd ?? '종 미상'}</h1>

          <div className="detail-tags">
            {a.sexCd && <span className="tag">{SEX[a.sexCd]}</span>}
            {a.age && <span className="tag">{a.age}</span>}
            {a.neuterYn && a.neuterYn !== 'U' && <span className="tag">{NEUTER[a.neuterYn]}</span>}
            {a.colorNm && <span className="tag">{a.colorNm}</span>}
          </div>

          <div className="detail-section">
            <h2>분실 정보</h2>
            <div className="detail-row">
              <span>분실일시</span>
              <span>{a.happenDt?.slice(0, 16).replace('T', ' ') ?? '-'}</span>
            </div>
            <div className="detail-row">
              <span>분실 장소</span>
              <span>{a.happenAddr}{a.happenAddrDtl ? ` ${a.happenAddrDtl}` : ''}</span>
            </div>
            {a.happenPlace && (
              <div className="detail-row">
                <span>상세 위치</span>
                <span>{a.happenPlace}</span>
              </div>
            )}
            {a.orgNm && (
              <div className="detail-row">
                <span>담당 기관</span>
                <span>{a.orgNm}</span>
              </div>
            )}
          </div>

          {a.specialMark && (
            <div className="detail-section">
              <h2>특이사항</h2>
              <p className="detail-special">{a.specialMark}</p>
            </div>
          )}

          <div className="detail-section">
            <h2>연락처</h2>
            {a.callName && (
              <div className="detail-row">
                <span>이름</span>
                <span>{a.callName}</span>
              </div>
            )}
            {a.callTel && (
              <a className="detail-call-btn" href={`tel:${a.callTel}`}>
                📞 {a.callTel} 전화하기
              </a>
            )}
          </div>

        </div>
      </main>
    </div>
  )
}
