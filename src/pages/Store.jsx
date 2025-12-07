import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Store() {
  useEffect(() => {
    document.title = '스토어 - 유지보수 - 프리미엄웹'
  }, [])

  const plans = [
    {
      name: "베이직",
      price: "5만원",
      period: "/월",
      desc: "소규모 홈페이지에 적합",
      features: [
        "월 5회 콘텐츠 수정",
        "기본 보안 관리",
        "이메일 기술 지원",
        "월간 백업 1회",
      ],
      popular: false,
      color: "gray"
    },
    {
      name: "스탠다드",
      price: "10만원",
      period: "/월",
      desc: "일반 기업 홈페이지에 추천",
      features: [
        "월 15회 콘텐츠 수정",
        "보안 관리 및 백업",
        "전화/채팅 지원",
        "월간 리포트 제공",
        "SSL 인증서 관리",
      ],
      popular: true,
      color: "primary"
    },
    {
      name: "프리미엄",
      price: "20만원",
      period: "/월",
      desc: "대규모 프로젝트 및 쇼핑몰",
      features: [
        "무제한 콘텐츠 수정",
        "전담 매니저 배정",
        "24시간 긴급 지원",
        "주간 리포트 제공",
        "서버 모니터링",
        "성능 최적화",
      ],
      popular: false,
      color: "gray"
    },
  ]

  const addons = [
    { icon: "🛡️", name: "보안 패키지", price: "8만원", unit: "/월", desc: "SSL, 정기 보안 점검, 악성코드 검사" },
    { icon: "📊", name: "분석 리포트", price: "5만원", unit: "/월", desc: "방문자 통계, 유입 경로 분석" },
    { icon: "💾", name: "백업 서비스", price: "3만원", unit: "/월", desc: "매일 자동 백업, 30일 보관" },
    { icon: "⚡", name: "속도 최적화", price: "30만원", unit: "(1회)", desc: "페이지 로딩 속도 개선" },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-primary-600 to-sky-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">STORE</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              유지보수
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              안정적인 홈페이지 운영을 위한 유지보수 서비스
            </p>
          </div>
        </div>
      </section>

      {/* Why Maintenance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-4">왜 유지보수가 필요할까요?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🔒", title: "보안 유지", desc: "정기적인 보안 업데이트로 해킹과 악성코드로부터 사이트를 보호합니다." },
              { icon: "⚡", title: "성능 유지", desc: "지속적인 최적화로 빠른 로딩 속도와 안정적인 서비스를 유지합니다." },
              { icon: "📈", title: "콘텐츠 관리", desc: "최신 정보를 유지하여 방문자에게 신뢰감을 주고 검색 순위를 높입니다." },
            ].map((item, idx) => (
              <div key={idx} className="group text-center p-8 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-primary-50 hover:to-sky-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">유지보수 플랜</h2>
            <p className="text-gray-600">비즈니스 규모에 맞는 플랜을 선택하세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-primary-600 to-sky-600 text-white shadow-2xl scale-105' : 'bg-white hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900 group-hover:text-primary-600'} transition-colors`}>{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>{plan.desc}</p>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-primary-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-primary-200' : 'text-primary-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-primary-600 hover:bg-gray-100' : 'bg-gradient-to-r from-primary-600 to-sky-600 text-white hover:shadow-lg'} hover:scale-105`}
                >
                  신청하기
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 font-bold text-sm tracking-wider">ADD-ON</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">추가 서비스</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, idx) => (
              <div key={idx} className="group p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-primary-50 hover:to-sky-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{addon.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{addon.name}</h3>
                <div className="text-2xl font-black text-primary-600 mb-2">{addon.price}<span className="text-sm font-normal text-gray-500">{addon.unit}</span></div>
                <p className="text-sm text-gray-600">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">맞춤 플랜이 필요하신가요?</h2>
          <p className="text-xl text-gray-300 mb-8">우리 회사에 맞는 유지보수 플랜을 찾아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-primary-500 to-sky-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            상담 신청하기
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Store
