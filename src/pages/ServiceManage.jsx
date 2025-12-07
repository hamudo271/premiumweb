import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ServiceManage() {
  useEffect(() => {
    document.title = '관리 대행 - 프리미엄웹'
  }, [])

  const services = [
    { icon: "📝", title: "콘텐츠 관리", desc: "이미지, 텍스트, 게시물 등 콘텐츠 업데이트를 대신 해드립니다." },
    { icon: "🎨", title: "디자인 수정", desc: "배너 교체, 레이아웃 수정 등 디자인 변경 작업을 진행합니다." },
    { icon: "🛡️", title: "보안 관리", desc: "정기적인 보안 점검과 업데이트로 안전하게 관리합니다." },
    { icon: "📊", title: "분석 리포트", desc: "월간 방문자 통계 및 분석 리포트를 제공합니다." },
    { icon: "💬", title: "기술 지원", desc: "문의사항에 대해 빠른 기술 지원을 제공합니다." },
    { icon: "🔄", title: "백업 관리", desc: "정기적인 백업으로 데이터를 안전하게 보관합니다." },
  ]

  const pricing = [
    { name: "베이직", price: "5만원", period: "/월", features: ["월 5회 콘텐츠 수정", "기본 보안 관리", "이메일 지원"], color: "gray" },
    { name: "스탠다드", price: "10만원", period: "/월", features: ["월 15회 콘텐츠 수정", "보안 관리 및 백업", "전화/채팅 지원", "월간 리포트"], popular: true, color: "indigo" },
    { name: "프리미엄", price: "20만원", period: "/월", features: ["무제한 콘텐츠 수정", "전담 매니저 배정", "24시간 긴급 지원", "주간 리포트"], color: "gray" },
  ]

  const benefits = [
    { title: "본업에 집중", desc: "홈페이지 관리는 전문가에게 맡기고 본업에 집중하세요" },
    { title: "비용 절감", desc: "전담 직원 채용 대비 합리적인 비용으로 전문 관리 가능" },
    { title: "전문 관리", desc: "웹 전문가가 체계적으로 관리하여 안정적인 운영 가능" },
    { title: "빠른 대응", desc: "문제 발생 시 즉각적인 대응으로 비즈니스 손실 최소화" },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-indigo-600 to-purple-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">MANAGEMENT</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              관리 대행
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              홈페이지 관리, 전문가에게 맡기세요
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-indigo-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              서비스 신청하기
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-4">왜 관리 대행이 필요할까요?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="group text-center p-8 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-black mb-6 group-hover:scale-110 transition-transform">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-bold text-sm tracking-wider">SERVICES</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">관리 대행 서비스</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-indigo-500 group-hover:scale-110 transition-all duration-300">
                  <span className="group-hover:scale-0 transition-transform">{service.icon}</span>
                  <svg className="w-8 h-8 text-white absolute scale-0 group-hover:scale-100 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">관리 대행 요금</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105' : 'bg-gray-50 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-indigo-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-indigo-200' : 'text-indigo-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-indigo-600 hover:bg-gray-100' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg'} hover:scale-105`}
                >
                  신청하기
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">편하게 맡기세요</h2>
          <p className="text-xl text-gray-300 mb-8">지금 바로 상담 받고 편하게 맡기세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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

export default ServiceManage
