import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import './NotFoundPage.css'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="nf-page">
      <div className="nf-content">
        <img src={pawImg} alt="pawse" className="nf-paw" />
        <h1>404</h1>
        <p className="nf-title">페이지를 찾을 수 없어요</p>
        <p className="nf-desc">주소가 잘못됐거나 삭제된 페이지예요.</p>
        <button onClick={() => navigate('/')}>홈으로 돌아가기</button>
      </div>
    </div>
  )
}
