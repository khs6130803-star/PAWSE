import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './Footer.css'

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="PAWSE" />
          <span>PAWSE</span>
        </div>
        <nav className="footer-nav">
          <span onClick={() => navigate('/adopt')}>입양하기</span>
          <span onClick={() => navigate('/find')}>분실동물 찾기</span>
          <span onClick={() => navigate('/volunteer')}>봉사하기</span>
          <span onClick={() => navigate('/donate')}>후원하기</span>
          <span onClick={() => navigate('/report')}>제보하기</span>
          <span onClick={() => navigate('/about')}>ABOUT</span>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} PAWSE · 공공데이터 기반 유기동물 연결 플랫폼</p>
      </div>
    </footer>
  )
}
