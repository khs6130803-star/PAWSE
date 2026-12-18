import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './AboutPage.css'
import './SubPage.css'

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <div className="about-page">
      <header className="sub-header">
        <div className="sub-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" />
          <span>PAWSE</span>
        </div>
        <button className="sub-back-btn" onClick={() => navigate(-1)}>뒤로</button>
      </header>

      <main className="about-main">
        <section className="about-hero">
          <div className="about-hero-tag">ABOUT <span className="en-word">PAWSE</span></div>
          <h1>동물을 위한 작은 연결,<br /><span className="en-word">PAWSE</span>가 만들어갑니다</h1>
          <p>PAWSE는 유기동물 입양, 실종 동물 제보, 봉사 연결, 후원을 한 곳에서 이어주는 플랫폼입니다.</p>
        </section>

        <section className="about-section">
          <div className="about-section-content">
            <h2>왜 <span className="en-word">PAWSE</span>인가요?</h2>
            <p>
              매년 수만 마리의 동물이 보호소에서 새 가족을 기다리고 있어요.
              하지만 입양 정보는 여러 사이트에 흩어져 있고, 봉사활동을 찾는 것도 쉽지 않아요.
            </p>
            <p>
              PAWSE는 흩어진 정보를 한데 모아, 동물을 돕고 싶은 사람과 도움이 필요한 동물을 더 쉽게 연결합니다.
              입양을 고민 중이든, 주말에 봉사를 나가고 싶든, 길에서 동물을 발견했든 — PAWSE에서 시작할 수 있어요.
            </p>
          </div>
        </section>

        <section className="about-values">
          <h2><span className="en-word">PAWSE</span>가 하는 일</h2>
          <div className="about-values-grid">
            <div className="about-value-card">
              <span className="about-value-icon">🐾</span>
              <h3>입양 연결</h3>
              <p>농림축산식품부 공공데이터 기반으로 전국 보호소의 유기동물 입양 정보를 실시간으로 보여줍니다.</p>
            </div>
            <div className="about-value-card">
              <span className="about-value-icon">🔍</span>
              <h3>실종·목격 제보</h3>
              <p>잃어버린 동물을 찾거나, 길에서 발견한 동물을 제보할 수 있어요. 개인정보는 외부에 공개되지 않습니다.</p>
            </div>
            <div className="about-value-card">
              <span className="about-value-icon">🤝</span>
              <h3>봉사 연결</h3>
              <p>1365 자원봉사포털의 동물 관련 봉사활동을 모아서 보여드립니다. 직접 신청 링크로 바로 연결돼요.</p>
            </div>
            <div className="about-value-card">
              <span className="about-value-icon">💚</span>
              <h3>후원 안내</h3>
              <p>신뢰할 수 있는 동물보호단체들을 소개하고, 후원으로 이어질 수 있도록 안내합니다.</p>
            </div>
          </div>
        </section>

        <section className="about-data">
          <h2>사용 중인 공공데이터</h2>
          <div className="about-data-table">
            <div className="about-data-row about-data-head">
              <span>기관</span>
              <span>설명</span>
              <span>엔드포인트</span>
            </div>
            <div className="about-data-row">
              <span>농림축산식품부</span>
              <span>유기동물 보호 현황 및 입양 정보</span>
              <code>abandonmentPublicService_v2</code>
            </div>
            <div className="about-data-row">
              <span>농림축산식품부</span>
              <span>반려동물 분실신고 정보</span>
              <code>lossInfoService</code>
            </div>
            <div className="about-data-row">
              <span>행정안전부</span>
              <span>1365 자원봉사 참여 정보</span>
              <code>volunteerPartcptnService</code>
            </div>
          </div>
        </section>

        <section className="about-contact">
          <h2>문의 및 피드백</h2>
          <p>서비스 불편사항이나 제안이 있으시면 화면 오른쪽 하단의 <strong>문의하기</strong> 버튼을 이용해 주세요.</p>
        </section>
      </main>
    </div>
  )
}
