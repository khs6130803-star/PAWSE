import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './ReportPage.css'

const FORMSPREE_ID = 'xzegvqyb'

function LostForm({ onBack }) {
  const [form, setForm] = useState({
    animalType: '', breed: '', color: '', features: '',
    lostDate: '', lostArea: '', contact: '', extra: '',
  })
  const [photo, setPhoto] = useState(null)
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const fd = new FormData()
      fd.append('_subject', '[PAWSE 실종동물 제보]')
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (photo) fd.append('photo', photo)
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST', headers: { Accept: 'application/json' }, body: fd,
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch { setStatus('error') }
  }

  if (status === 'done') return (
    <div className="report-success">
      <div className="report-success-icon">🐾</div>
      <h2>제보가 접수됐어요.</h2>
      <p>검토 후 등록해드릴게요. 소중한 제보 감사해요.</p>
      <button onClick={onBack}>다른 제보하기</button>
    </div>
  )

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <div className="report-form-header">
        <button type="button" className="report-back-link" onClick={onBack}>← 뒤로</button>
        <h2>실종 동물 제보</h2>
        <p>우리 아이를 찾고 있어요. 연락처는 외부에 공개되지 않습니다.</p>
      </div>

      <div className="report-safety-notice">
        🔒 연락처와 정확한 주소는 공개 게시물에 노출되지 않으며, 검토 후 등록됩니다.
      </div>

      <div className="report-fields">
        <div className="report-field-group">
          <label>동물 사진</label>
          <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
        </div>

        <div className="report-row">
          <div className="report-field-group">
            <label>동물 종류 <span>*</span></label>
            <select name="animalType" value={form.animalType} onChange={handleChange} required>
              <option value="">선택</option>
              {['강아지', '고양이', '기타'].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div className="report-field-group">
            <label>품종</label>
            <input name="breed" value={form.breed} onChange={handleChange} placeholder="예: 말티즈, 코숏" />
          </div>
        </div>

        <div className="report-row">
          <div className="report-field-group">
            <label>털 색상</label>
            <input name="color" value={form.color} onChange={handleChange} placeholder="예: 흰색, 갈색" />
          </div>
          <div className="report-field-group">
            <label>실종 날짜 <span>*</span></label>
            <input type="date" name="lostDate" value={form.lostDate} onChange={handleChange} required />
          </div>
        </div>

        <div className="report-field-group">
          <label>마지막으로 확인된 지역 <span>*</span></label>
          <input name="lostArea" value={form.lostArea} onChange={handleChange} placeholder="예: 서울시 마포구 합정동 (동 단위까지만)" required />
        </div>

        <div className="report-field-group">
          <label>외형 및 특징</label>
          <textarea name="features" value={form.features} onChange={handleChange}
            placeholder="목줄 색상, 특이 표시, 중성화 여부, 이름 등을 적어주세요." rows={3} />
        </div>

        <div className="report-field-group">
          <label>보호자 연락처 (비공개) <span>*</span></label>
          <input name="contact" value={form.contact} onChange={handleChange}
            placeholder="전화번호 또는 이메일 — 외부에 공개되지 않습니다." required />
        </div>

        <div className="report-field-group">
          <label>추가 메모</label>
          <textarea name="extra" value={form.extra} onChange={handleChange}
            placeholder="현재 찾고 있는 범위, 전달할 말 등 자유롭게 적어주세요." rows={2} />
        </div>
      </div>

      {status === 'error' && <p className="report-error">전송 중 오류가 발생했어요. 다시 시도해주세요.</p>}

      <button type="submit" className="report-submit" disabled={status === 'sending'}>
        {status === 'sending' ? '제출 중...' : '제보 접수하기 →'}
      </button>
    </form>
  )
}

function FoundForm({ onBack }) {
  const [form, setForm] = useState({
    foundDate: '', foundTime: '', foundArea: '',
    animalType: '', appearance: '', condition: '', contact: '', extra: '',
  })
  const [photo, setPhoto] = useState(null)
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const fd = new FormData()
      fd.append('_subject', '[PAWSE 목격동물 제보]')
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      if (photo) fd.append('photo', photo)
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST', headers: { Accept: 'application/json' }, body: fd,
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch { setStatus('error') }
  }

  if (status === 'done') return (
    <div className="report-success">
      <div className="report-success-icon">🐾</div>
      <h2>제보가 접수됐어요.</h2>
      <p>검토 후 등록해드릴게요. 소중한 제보 감사해요.</p>
      <button onClick={onBack}>다른 제보하기</button>
    </div>
  )

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <div className="report-form-header">
        <button type="button" className="report-back-link" onClick={onBack}>← 뒤로</button>
        <h2>목격 동물 제보</h2>
        <p>길에서 동물을 발견했어요. 연락처는 외부에 공개되지 않습니다.</p>
      </div>

      <div className="report-safety-notice">
        🔒 연락처와 정확한 위치는 공개 게시물에 노출되지 않으며, 검토 후 등록됩니다.<br />
        ⚠️ 다치거나 위험한 동물은 직접 붙잡지 말고 관할 지자체 동물보호센터에 신고해주세요.
      </div>

      <div className="report-fields">
        <div className="report-field-group">
          <label>목격 사진</label>
          <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
        </div>

        <div className="report-row">
          <div className="report-field-group">
            <label>목격 날짜 <span>*</span></label>
            <input type="date" name="foundDate" value={form.foundDate} onChange={handleChange} required />
          </div>
          <div className="report-field-group">
            <label>목격 시간</label>
            <input type="time" name="foundTime" value={form.foundTime} onChange={handleChange} />
          </div>
        </div>

        <div className="report-field-group">
          <label>목격 지역 <span>*</span></label>
          <input name="foundArea" value={form.foundArea} onChange={handleChange}
            placeholder="예: 서울시 마포구 합정동 (동 단위까지만)" required />
        </div>

        <div className="report-row">
          <div className="report-field-group">
            <label>동물 종류 <span>*</span></label>
            <select name="animalType" value={form.animalType} onChange={handleChange} required>
              <option value="">선택</option>
              {['강아지', '고양이', '기타'].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div className="report-field-group">
            <label>현재 동물 상태</label>
            <select name="condition" value={form.condition} onChange={handleChange}>
              <option value="">선택</option>
              {['건강해 보임', '다쳐 보임', '겁먹은 상태', '모르겠음'].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
        </div>

        <div className="report-field-group">
          <label>외형 및 특징</label>
          <textarea name="appearance" value={form.appearance} onChange={handleChange}
            placeholder="털 색상, 크기, 목줄 착용 여부, 특이 표시 등을 적어주세요." rows={3} />
        </div>

        <div className="report-field-group">
          <label>제보자 연락처 (비공개) <span>*</span></label>
          <input name="contact" value={form.contact} onChange={handleChange}
            placeholder="전화번호 또는 이메일 — 외부에 공개되지 않습니다." required />
        </div>

        <div className="report-field-group">
          <label>추가 메모</label>
          <textarea name="extra" value={form.extra} onChange={handleChange}
            placeholder="현재 위치에 있는지 여부, 전달할 말 등 자유롭게 적어주세요." rows={2} />
        </div>
      </div>

      {status === 'error' && <p className="report-error">전송 중 오류가 발생했어요. 다시 시도해주세요.</p>}

      <button type="submit" className="report-submit" disabled={status === 'sending'}>
        {status === 'sending' ? '제출 중...' : '제보 접수하기 →'}
      </button>
    </form>
  )
}

export default function ReportPage() {
  const navigate = useNavigate()
  const [view, setView] = useState('landing') // landing | lost | found

  return (
    <div className="report-page">
      <header className="report-header">
        <div className="report-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" />
          <span>PAWSE</span>
        </div>
        <button className="report-back-btn" onClick={() => view === 'landing' ? navigate(-1) : setView('landing')}>
          ← {view === 'landing' ? '돌아가기' : '처음으로'}
        </button>
      </header>

      {view === 'landing' && (
        <div className="report-landing">
          <div className="report-landing-hero">
            <h1>Help Us Find Them</h1>
            <p>작은 제보 하나가 소중한 생명을 가족의 품으로 돌아가게 할 수 있습니다.</p>
          </div>

          <div className="report-cards">
            <div className="report-card" onClick={() => setView('lost')}>
              <span className="report-card-emoji">🔍</span>
              <h2>실종 동물 제보</h2>
              <p>우리 아이를 찾고 있어요.</p>
              <span className="report-card-link">제보하기 →</span>
            </div>
            <div className="report-card" onClick={() => setView('found')}>
              <span className="report-card-emoji">👀</span>
              <h2>목격 동물 제보</h2>
              <p>길에서 동물을 발견했어요.</p>
              <span className="report-card-link">제보하기 →</span>
            </div>
          </div>

          <div className="report-safety-box">
            <h3>🛡️ 안전하게 운영해요</h3>
            <ul>
              <li>모든 제보는 검토 후 등록됩니다.</li>
              <li>전화번호·이메일 등 개인 연락처는 공개 게시물에 노출되지 않습니다.</li>
              <li>정확한 집 주소 대신 동 단위 지역만 표시됩니다.</li>
              <li>다치거나 위험한 동물은 관할 지자체 동물보호센터에 신고해주세요.</li>
              <li>허위 제보는 신고·삭제 처리됩니다.</li>
            </ul>
          </div>
        </div>
      )}

      {view === 'lost' && <LostForm onBack={() => setView('landing')} />}
      {view === 'found' && <FoundForm onBack={() => setView('landing')} />}
    </div>
  )
}
