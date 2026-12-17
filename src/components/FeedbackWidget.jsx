import { useState } from 'react'
import './FeedbackWidget.css'

const CATEGORIES = ['불편사항', '버그 신고', '개선 제안', '기타']

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState('불편사항')
  const [message, setMessage] = useState('')
  const [contact, setContact] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  function handleClose() {
    setOpen(false)
    setStatus('idle')
    setMessage('')
    setContact('')
    setCategory('불편사항')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!message.trim()) return
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/xzegvqyb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[PAWSE 피드백] ${category}`,
          category,
          message,
          contact: contact || '미입력',
        }),
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <button className="fb-trigger" onClick={() => setOpen(true)} aria-label="문의하기">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span>문의하기</span>
      </button>

      {open && (
        <div className="fb-overlay" onClick={e => e.target === e.currentTarget && handleClose()}>
          <div className="fb-modal">
            <div className="fb-header">
              <h3>문의하기</h3>
              <button className="fb-close" onClick={handleClose}>✕</button>
            </div>

            {status === 'done' ? (
              <div className="fb-done">
                <div className="fb-done-icon">🐾</div>
                <p>소중한 의견 감사해요!</p>
                <span>더 나은 PAWSE를 만들기 위해 반영할게요.</span>
                <button className="fb-btn-submit" onClick={handleClose}>닫기</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="fb-desc">불편하셨던 점이나 궁금한 사항을 알려주세요.</p>

                <label className="fb-label">카테고리</label>
                <div className="fb-category-row">
                  {CATEGORIES.map(c => (
                    <button
                      key={c}
                      type="button"
                      className={`fb-cat-btn${category === c ? ' active' : ''}`}
                      onClick={() => setCategory(c)}
                    >{c}</button>
                  ))}
                </div>

                <label className="fb-label">내용 <span className="fb-required">*</span></label>
                <textarea
                  className="fb-textarea"
                  placeholder="어떤 점이 불편하셨나요? 자유롭게 작성해주세요."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={4}
                  required
                />

                <label className="fb-label">연락처 <span className="fb-optional">(선택)</span></label>
                <input
                  className="fb-input"
                  type="text"
                  placeholder="이메일 또는 연락 가능한 번호"
                  value={contact}
                  onChange={e => setContact(e.target.value)}
                />

                {status === 'error' && <p className="fb-error">전송에 실패했어요. 다시 시도해주세요.</p>}

                <button
                  className="fb-btn-submit"
                  type="submit"
                  disabled={status === 'sending' || !message.trim()}
                >
                  {status === 'sending' ? '전송 중...' : '보내기'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
