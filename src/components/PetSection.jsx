import { useState, forwardRef, useImperativeHandle, useRef } from 'react'
import Animals from './Animals'
import RescuedAnimals from './RescuedAnimals'
import './PetSection.css'

const PetSection = forwardRef((props, ref) => {
  const [tab, setTab] = useState('adopt')
  const sectionRef = useRef(null)

  useImperativeHandle(ref, () => ({
    goToAdopt() {
      setTab('adopt')
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
    },
    goToLost() {
      setTab('lost')
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
    },
  }))

  return (
    <div className="pet-section-wrap" ref={sectionRef}>
      <div className="pet-tabs">
        <button
          className={`pet-tab ${tab === 'adopt' ? 'active' : ''}`}
          onClick={() => setTab('adopt')}
        >
          🐾 입양 가능한 아이들
        </button>
        <button
          className={`pet-tab ${tab === 'lost' ? 'active' : ''}`}
          onClick={() => setTab('lost')}
        >
          🔍 분실동물 찾기
        </button>
      </div>

      {tab === 'adopt' ? <RescuedAnimals /> : <Animals />}
    </div>
  )
})

PetSection.displayName = 'PetSection'
export default PetSection
