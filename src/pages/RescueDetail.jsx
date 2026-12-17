import { useLocation, useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './AnimalDetail.css'

const SEX = { M: '수컷', F: '암컷', Q: '미상' }
const NEUTER = { Y: '중성화 O', N: '중성화 X', U: '미상' }

export default function RescueDetail() {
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
      <header className="detail-header">
        <div className="detail-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" className="detail-logo" />
          <span>PAWSE</span>
        </div>
        <button className="detail-back" onClick={() => navigate(-1)}>← 돌아가기</button>
      </header>

      <main className="detail-main">
        <div className="detail-img-wrap">
          {a.popfile1
            ? <img src={a.popfile1} alt="animal" />
            : <div className="detail-no-img">📷 사진 없음</div>
          }
          <span className="detail-badge" style={{ background: '#6b7c42' }}>{a.processState ?? '보호중'}</span>
        </div>

        <div className="detail-info">
          <h1>{a.kindNm ?? '종 미상'} <small style={{ fontSize: '0.6em', color: '#888' }}>{a.upKindNm}</small></h1>

          <div className="detail-tags">
            {a.sexCd && <span className="tag">{SEX[a.sexCd]}</span>}
            {a.age && <span className="tag">{a.age}</span>}
            {a.neuterYn && a.neuterYn !== 'U' && <span className="tag">{NEUTER[a.neuterYn]}</span>}
            {a.colorCd && <span className="tag">{a.colorCd}</span>}
            {a.weight && <span className="tag">{a.weight}</span>}
          </div>

          {a.vaccinationChk && (
            <div className="detail-tags" style={{ marginTop: 8 }}>
              {a.vaccinationChk.split(',').map(v => (
                <span className="tag" key={v} style={{ background: '#e8f0d8' }}>💉 {v.trim()}</span>
              ))}
            </div>
          )}

          <div className="detail-section">
            <h2>구조 정보</h2>
            {a.happenDt && (
              <div className="detail-row">
                <span>구조일</span>
                <span>{a.happenDt}</span>
              </div>
            )}
            {a.happenPlace && (
              <div className="detail-row">
                <span>발견 장소</span>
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

          <div className="detail-section">
            <h2>공고 정보</h2>
            {a.noticeNo && (
              <div className="detail-row">
                <span>공고번호</span>
                <span>{a.noticeNo}</span>
              </div>
            )}
            {a.noticeSdt && (
              <div className="detail-row">
                <span>공고 기간</span>
                <span>{a.noticeSdt} ~ {a.noticeEdt}</span>
              </div>
            )}
          </div>

          <div className="detail-section">
            <h2>보호소 정보</h2>
            {a.careNm && (
              <div className="detail-row">
                <span>보호소</span>
                <span>{a.careNm}</span>
              </div>
            )}
            {a.careAddr && (
              <div className="detail-row">
                <span>주소</span>
                <span>{a.careAddr}</span>
              </div>
            )}
            {a.careTel && (
              <a className="detail-call-btn" href={`tel:${a.careTel}`}>
                📞 {a.careTel} 보호소 전화하기
              </a>
            )}
          </div>

          {a.specialMark && (
            <div className="detail-section">
              <h2>특이사항</h2>
              <p className="detail-special">{a.specialMark}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
