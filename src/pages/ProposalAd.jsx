import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ProposalAd() {
  useEffect(() => {
    document.title = '광고대행업 홈페이지 - 프리미엄웹'
  }, [])

  const features = [
    { icon: "🎯", title: "서비스 소개", desc: "온/오프라인 광고, 퍼포먼스 마케팅, 브랜딩 등 서비스를 명확하게 소개" },
    { icon: "📁", title: "포트폴리오", desc: "성공 사례와 캠페인 결과를 시각적으로 보여주는 포트폴리오 섹션" },
    { icon: "📈", title: "성과 지표", desc: "광고 성과, 고객 수, 집행 금액 등 신뢰를 주는 숫자 표시" },
    { icon: "👥", title: "팀 소개", desc: "전문성을 보여주는 팀원 소개 및 조직 구조" },
    { icon: "💬", title: "고객 후기", desc: "실제 클라이언트의 후기와 추천사" },
    { icon: "📞", title: "빠른 문의", desc: "바로 상담 연결이 가능한 문의 폼 및 연락처" },
  ]

  const pricing = [
    { name: "스타터", price: "80만원", features: ["5페이지 구성", "서비스 소개", "포트폴리오 섹션", "문의 폼"] },
    { name: "프로", price: "150만원", features: ["8페이지 구성", "맞춤형 디자인", "포트폴리오 갤러리", "팀 소개 페이지", "뉴스/블로그"], popular: true },
    { name: "엔터프라이즈", price: "250만원", features: ["무제한 페이지", "프리미엄 디자인", "다국어 지원", "통계 연동", "6개월 유지보수"] },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 to-indigo-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">업종별 제안</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              광고대행업
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              광고대행사를 위한 맞춤형 홈페이지 제안
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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
              <span className="text-blue-600 font-bold text-sm tracking-wider">FOR AD AGENCY</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6">광고대행사에 최적화된 홈페이지</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                광고대행사의 전문성과 포트폴리오를 효과적으로 보여줄 수 있는 홈페이지를 제작합니다.
                클라이언트가 신뢰할 수 있는 이미지를 구축하고, 문의 전환율을 높이는 것에 집중합니다.
              </p>
              <div className="flex gap-4">
                <Link to="/portfolio" className="px-6 py-3 bg-blue-100 text-blue-600 font-semibold rounded-lg hover:bg-blue-200 transition-all">
                  포트폴리오 보기
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-white/30 text-8xl font-black">AD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold text-sm tracking-wider">FEATURES</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">필수 요소</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-500 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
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
            <span className="text-blue-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">패키지 가격</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-2xl scale-105' : 'bg-gray-50 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-blue-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">~</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-blue-200' : 'text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg'} hover:scale-105`}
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
          <h2 className="text-4xl font-black mb-4">광고대행사 홈페이지 상담</h2>
          <p className="text-xl text-gray-300 mb-8">업종에 맞는 맞춤 상담을 받아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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

export default ProposalAd
