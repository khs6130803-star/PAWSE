import { useNavigate } from 'react-router-dom'
import pawImg from '../assets/paw.png'
import RescuedAnimals from '../components/RescuedAnimals'

export default function AdoptPage() {
  const navigate = useNavigate()
  return (
    <div>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', height: 68, background: '#f7f2ea', borderBottom: '1px solid #e8e0d0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <img src={pawImg} alt="pawse" style={{ width: 48, height: 48, objectFit: 'contain' }} />
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>PAWSE</span>
        </div>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: '1.5px solid #333', borderRadius: 8, padding: '8px 18px', cursor: 'pointer', fontSize: 14 }}>뒤로</button>
      </header>
      <RescuedAnimals />
    </div>
  )
}
