import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ServiceWeb() {
  useEffect(() => {
    document.title = '홈페이지 제작 - 프리미엄웹'
  }, [])

  const features = [
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ), 
      title: "맞춤형 디자인", 
      desc: "템플릿 없이 브랜드 아이덴티티에 맞춰 처음부터 디자인합니다." 
    },
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ), 
      title: "반응형 제작", 
      desc: "PC, 태블릿, 모바일 모든 기기에서 최적화된 화면을 제공합니다." 
    },
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ), 
      title: "빠른 로딩 속도", 
      desc: "최적화된 코드로 빠른 로딩과 쾌적한 사용자 경험을 제공합니다." 
    },
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ), 
      title: "SEO 최적화", 
      desc: "검색엔진 최적화로 더 많은 고객이 찾아올 수 있도록 합니다." 
    },
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ), 
      title: "보안 설정", 
      desc: "SSL 인증서 적용 및 보안 설정으로 안전한 홈페이지를 제공합니다." 
    },
    { 
      icon: (
        <svg className="w-8 h-8 text-primary-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ), 
      title: "관리자 교육", 
      desc: "홈페이지 관리 방법을 1:1로 교육해 드립니다." 
    },
  ]

  const process = [
    { step: "01", title: "상담 및 기획", desc: "요구사항 파악 및 기획안 작성", duration: "1~2일" },
    { step: "02", title: "디자인", desc: "시안 제작 및 피드백 반영", duration: "5~7일" },
    { step: "03", title: "개발", desc: "퍼블리싱 및 기능 구현", duration: "5~7일" },
    { step: "04", title: "테스트", desc: "품질 검수 및 수정", duration: "2~3일" },
    { step: "05", title: "오픈", desc: "사이트 오픈 및 교육", duration: "1일" },
  ]

  const pricing = [
    { 
      name: "원페이지", 
      price: "50만원", 
      popular: false,
      features: ["1페이지 구성", "반응형 디자인", "기본 SEO 설정", "2주 내 제작", "1개월 무료 유지보수"],
      color: "gray"
    },
    { 
      name: "기업 홈페이지", 
      price: "110만원", 
      popular: true,
      features: ["5~7페이지 구성", "맞춤형 디자인", "반응형 디자인", "SEO 최적화", "3~4주 내 제작", "3개월 무료 유지보수"],
      color: "primary"
    },
    { 
      name: "쇼핑몰", 
      price: "200만원", 
      popular: false,
      features: ["쇼핑몰 기능 포함", "결제 시스템 연동", "상품 관리 시스템", "4~6주 내 제작", "6개월 무료 유지보수"],
      color: "gray"
    },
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
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">HOMEPAGE</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-snug">
              홈페이지 제작
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              템플릿 없이 처음부터 맞춤 제작하는 프리미엄 홈페이지
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/contact"
                className="group inline-flex items-center px-8 py-4 bg-white text-primary-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                무료 상담 신청
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link 
                to="/portfolio"
                className="inline-flex items-center px-8 py-4 border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300"
              >
                포트폴리오 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">WHY PREMIUMWEB</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 mb-4 leading-snug">왜 프리미엄웹인가요?</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              프리미엄웹은 템플릿을 사용하지 않고 빈 화면에서부터 고객님의 브랜드에 맞는 홈페이지를 처음부터 제작합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-gradient-to-br hover:from-primary-50 hover:to-sky-50 dark:hover:from-primary-900/30 dark:hover:to-sky-900/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-white dark:bg-gray-700 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">PROCESS</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 mb-4 leading-snug">제작 과정</h2>
            <p className="text-gray-600 dark:text-gray-300">체계적인 프로세스로 완성도 높은 결과물을 제공합니다</p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-sky-400 dark:from-primary-800 dark:via-primary-600 dark:to-sky-600 -translate-y-1/2 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((step, idx) => (
                <div key={idx} className="group relative">
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-sky-500 rounded-xl flex items-center justify-center text-white font-black text-lg mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{step.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{step.desc}</p>
                    <span className="inline-block px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-semibold rounded-full">{step.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 mb-4 leading-snug">가격 안내</h2>
            <p className="text-gray-600 dark:text-gray-300">합리적인 가격으로 고퀘리티 홈페이지를 제작해 드립니다</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-primary-600 to-sky-600 text-white shadow-2xl scale-105' : 'bg-gray-50 dark:bg-gray-800 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    BEST
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400'} transition-colors`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-primary-600 dark:text-primary-400'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">~</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600 dark:text-gray-300'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-primary-200' : 'text-primary-500 dark:text-primary-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  상담 신청
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 dark:text-gray-400 mt-8 text-sm">* 가격은 프로젝트 규모에 따라 달라질 수 있습니다. 정확한 견적은 상담 후 안내드립니다.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-[500px] h-[500px] bg-primary-500 rounded-full blur-3xl -top-40 -right-40"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-black mb-4">지금 바로 시작하세요</h2>
          <p className="text-xl text-gray-300 mb-8">무료 상담을 통해 맞춤형 견적을 받아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-primary-500 to-sky-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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

export default ServiceWeb
