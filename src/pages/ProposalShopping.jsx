import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ProposalShopping() {
  useEffect(() => {
    document.title = '쇼핑몰 홈페이지 - 프리미엄웹'
  }, [])

  const features = [
    { icon: "🛍️", title: "상품 관리", desc: "쉽고 빠른 상품 등록, 재고 관리, 옵션 설정 기능" },
    { icon: "💳", title: "간편 결제", desc: "PG사 연동, 네이버페이, 카카오페이 등 다양한 결제 수단 지원" },
    { icon: "📱", title: "모바일 최적화", desc: "어떤 기기에서도 완벽하게 보여지는 반응형 쇼핑몰 구축" },
    { icon: "📊", title: "매출 통계", desc: "일별/월별 매출, 인기 상품, 방문자 분석 대시보드 제공" },
    { icon: "🎫", title: "쿠폰/포인트", desc: "회원 등급별 혜택, 이벤트 쿠폰, 적립금 시스템" },
    { icon: "🚚", title: "배송 추적", desc: "자동 송장 입력 및 실시간 택배 배송 조회 연동" },
  ]

  const pricing = [
    { name: "스타터", price: "100만원", features: ["일반 쇼핑몰", "PG사 연동", "기본 디자인 스킨", "게시판 2개", "모바일 지원"] },
    { name: "스탠다드", price: "200만원", features: ["맞춤형 디자인", "회원 등급제", "쿠폰/적립금", "SNS 로그인", "통계 시스템"], popular: true },
    { name: "프리미엄", price: "350만원", features: ["독립형 쇼핑몰", "입점형 기능", "다국어 지원", "외부 API 연동", "1년 유지보수"] },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-orange-500 to-red-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">업종별 제안</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              쇼핑몰
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              매출을 높이는 고품격 쇼핑몰 제작
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-orange-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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
              <span className="text-orange-600 font-bold text-sm tracking-wider">FOR E-COMMERCE</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6">성공적인 온라인 비즈니스의 시작</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                누구나 쉽게 관리할 수 있는 관리자 페이지와 고객의 구매 욕구를 자극하는 세련된 디자인을 제공합니다.
                안정적인 시스템 구축으로 믿을 수 있는 쇼핑몰을 만들어드립니다.
              </p>
              <div className="flex gap-4">
                <Link to="/portfolio" className="px-6 py-3 bg-orange-100 text-orange-600 font-semibold rounded-lg hover:bg-orange-200 transition-all">
                  포트폴리오 보기
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-white/30 text-8xl font-black">SHOP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-bold text-sm tracking-wider">FEATURES</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">핵심 기능</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">{feature.title}</h3>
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
            <span className="text-orange-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">제작 비용</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-2xl scale-105' : 'bg-gray-50 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-orange-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">~</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-orange-200' : 'text-orange-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-orange-600 hover:bg-gray-100' : 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:shadow-lg'} hover:scale-105`}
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
          <h2 className="text-4xl font-black mb-4">쇼핑몰 창업 문의</h2>
          <p className="text-xl text-gray-300 mb-8">내 브랜드에 딱 맞는 쇼핑몰을 제안받아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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

export default ProposalShopping
