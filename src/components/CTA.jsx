import { Link } from 'react-router-dom'

function CTA({ title = "아직도 고민된다면", subtitle = "견적 조회부터 해보세요", desc = "조회만 해보세요. 100만원은 아끼실꺼에요", buttonText = "제작 견적 조회하기 →" }) {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container">
        <p className="cta-title">{title}</p>
        <h2 id="cta-title" className="cta-subtitle">{subtitle}</h2>
        <p className="cta-desc">{desc}</p>
        <Link to="/contact" className="btn-cta">{buttonText}</Link>
      </div>
    </section>
  )
}

export default CTA

