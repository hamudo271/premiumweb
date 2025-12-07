import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="event-badge" role="status">
          <span className="badge-text">절찬 이벤트</span> 함께해요
        </div>
        <p className="hero-subtitle">모든 사업자를 위한</p>
        <h1 id="hero-title" className="hero-title">맞춤형 홈페이지 제작</h1>
        <p className="hero-desc">무료로 신청하고 우리회사 홈페이지 만드세요</p>
        <div className="hero-buttons">
          <Link to="/contact" className="btn-primary">바로 신청하기</Link>
          <Link to="/contact" className="btn-secondary">무료 상담</Link>
        </div>
        <div className="price-badge">
          <span className="price-label">평균 제작 금액</span>
          <strong className="price-value">110만원</strong>
          <span className="price-note">25년 11월 기준 금액</span>
        </div>
      </div>
    </section>
  )
}

export default Hero

