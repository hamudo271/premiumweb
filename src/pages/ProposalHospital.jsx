import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ProposalHospital() {
  useEffect(() => {
    document.title = '병원 홈페이지 - 프리미엄웹'
  }, [])

  const features = [
    { icon: "🩺", title: "진료 안내", desc: "진료 과목, 의료진 소개, 진료 시간 등 필수 정보의 명확한 전달" },
    { icon: "📅", title: "예약 시스템", desc: "네이버 예약 연동 및 실시간 온라인 예약 기능" },
    { icon: "🏥", title: "병원 소개", desc: "병원 시설, 첨단 장비, 찾아오시는 길 안내" },
    { icon: "💬", title: "상담 커뮤니티", desc: "비밀글 기능이 있는 온라인 상담 게시판 및 자주 묻는 질문" },
    { icon: "📱", title: "모바일 최적화", desc: "환자들이 모바일에서도 쉽게 정보를 찾을 수 있는 반응형 웹" },
    { icon: "🔍", title: "건강 정보", desc: "질환 정보, 건강 상식 등 병원 블로그/뉴스 기능" },
  ]

  const pricing = [
    { name: "개인 의원", price: "150만원", features: ["10페이지 내외", "진료 안내", "온라인 예약 연동", "모바일 최적화", "기본 유지보수"] },
    { name: "전문 병원", price: "300만원", features: ["20페이지 내외", "맞춤형 디자인", "의료진 상세 소개", "상담 게시판", "블로그 연동"], popular: true },
    { name: "종합 병원", price: "500만원~", features: ["맞춤 구성", "진료과별 페이지", "인트라넷 연동 가능", "다국어 지원", "프리미엄 유지보수"] },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-green-500 to-teal-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">업종별 제안</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              병원/의료
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              환자에게 신뢰를 주는 병원 홈페이지
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-green-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              맞춤 상담 받기
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-green-600 font-bold text-sm tracking-wider">FOR HOSPITAL</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6">환자가 찾는 병원의 첫인상</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                병원의 전문성과 신뢰도를 높여주는 고품격 디자인을 제공합니다. 
                환자가 원하는 정보를 가장 빠르고 정확하게 전달하여 내원율을 높이는 데 기여합니다.
              </p>
              <div className="flex gap-4">
                <Link to="/portfolio" className="px-6 py-3 bg-green-100 text-green-600 font-semibold rounded-lg hover:bg-green-200 transition-all">
                  포트폴리오 보기
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-white/30 text-8xl font-black">MED</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-green-600 font-bold text-sm tracking-wider">FEATURES</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">필수 기능</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-green-500 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-green-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">제작 패키지</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-green-500 to-teal-600 text-white shadow-2xl scale-105' : 'bg-gray-50 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-green-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">~</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-green-200' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-green-600 hover:bg-gray-100' : 'bg-gradient-to-r from-green-500 to-teal-600 text-white hover:shadow-lg'} hover:scale-105`}
                >
                  상담 신청
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">병원 개원/리뉴얼 상담</h2>
          <p className="text-xl text-gray-300 mb-8">성공적인 병원 운영을 위한 홈페이지를 제안해드립니다</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-green-500 to-teal-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            무료 상담 신청하기
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ProposalHospital
