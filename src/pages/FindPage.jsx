import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import Animals from '../components/Animals'
import './SubPage.css'

export default function FindPage() {
  const navigate = useNavigate()
  return (
    <div>
      <header className="sub-header">
        <div className="sub-brand" onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" />
          <span>PAWSE</span>
        </div>
        <button className="sub-back-btn" onClick={() => navigate(-1)}>뒤로</button>
      </header>
      <Animals />
    </div>
  )
}
