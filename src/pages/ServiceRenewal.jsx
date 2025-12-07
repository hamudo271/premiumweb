import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ServiceRenewal() {
  useEffect(() => {
    document.title = '홈페이지 리뉴얼 - 프리미엄웹'
  }, [])

  const problems = [
    { icon: "📱", title: "모바일 미지원", desc: "모바일에서 홈페이지가 제대로 보이지 않는 경우" },
    { icon: "🎨", title: "오래된 디자인", desc: "디자인 트렌드가 맞지 않아 구식으로 보이는 경우" },
    { icon: "🐌", title: "느린 속도", desc: "홈페이지 로딩 속도가 느려 방문자가 이탈하는 경우" },
    { icon: "🔧", title: "관리 어려움", desc: "콘텐츠 수정이나 관리가 어려운 경우" },
    { icon: "🔒", title: "보안 취약", desc: "SSL 인증서가 없거나 보안이 취약한 경우" },
    { icon: "📉", title: "검색 노출 저조", desc: "검색엔진에서 노출이 잘 되지 않는 경우" },
  ]

  const process = [
    { step: "01", title: "현황 분석", desc: "기존 홈페이지 분석 및 개선점 도출" },
    { step: "02", title: "전략 수립", desc: "리뉴얼 방향 및 범위 설정" },
    { step: "03", title: "디자인", desc: "새로운 디자인 시안 제작" },
    { step: "04", title: "개발", desc: "퍼블리싱 및 기능 구현" },
    { step: "05", title: "데이터 이전", desc: "기존 콘텐츠 마이그레이션" },
    { step: "06", title: "오픈", desc: "테스트 및 사이트 오픈" },
  ]

  const pricing = [
    { name: "부분 리뉴얼", price: "30만원", features: ["기존 구조 유지", "디자인만 변경", "1~2주 내 완료"] },
    { name: "전체 리뉴얼", price: "80만원", features: ["디자인 전면 교체", "반응형 재구축", "SEO 최적화", "2~3주 내 완료"], popular: true },
    { name: "플랫폼 이전", price: "100만원", features: ["다른 플랫폼으로 이전", "콘텐츠 마이그레이션", "3~4주 내 완료"] },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-orange-500 to-red-500 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">RENEWAL</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              홈페이지 리뉴얼
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              오래된 홈페이지를 최신 트렌드에 맞게 새롭게
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-orange-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              무료 진단 받기
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-sm tracking-wider">PROBLEMS</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">리뉴얼이 필요한 경우</h2>
            <p className="text-gray-600">아래 상황에 해당된다면 리뉴얼을 고려해보세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {problems.map((problem, idx) => (
              <div key={idx} className="group p-8 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-orange-50 hover:to-red-50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {problem.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">{problem.title}</h3>
                <p className="text-gray-600">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-sm tracking-wider">BEFORE & AFTER</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">리뉴얼 전후 비교</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-200 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl">😔</span>
                <p className="text-gray-600 mt-4 font-bold">BEFORE</p>
                <p className="text-gray-500 text-sm">오래된 디자인, 모바일 미지원</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center text-white">
                <span className="text-6xl">🎉</span>
                <p className="mt-4 font-bold">AFTER</p>
                <p className="text-white/80 text-sm">모던한 디자인, 완벽한 반응형</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-sm tracking-wider">PROCESS</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">리뉴얼 과정</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {process.map((step, idx) => (
              <div key={idx} className="group text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white font-black text-lg mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  {step.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">리뉴얼 가격 안내</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-2xl scale-105' : 'bg-white hover:shadow-xl'}`}>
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
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-orange-600 hover:bg-gray-100' : 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'} hover:scale-105`}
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
          <h2 className="text-4xl font-black mb-4">현재 홈페이지 무료 진단</h2>
          <p className="text-xl text-gray-300 mb-8">현재 홈페이지 진단과 함께 맞춤 견적을 받아보세요</p>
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

export default ServiceRenewal
