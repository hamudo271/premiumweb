import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function ProposalEvent() {
  useEffect(() => {
    document.title = '행사/축제 홈페이지 - 프리미엄웹'
  }, [])

  const features = [
    { icon: "📅", title: "행사 일정", desc: "날짜, 시간, 프로그램 일정을 한눈에 보여주는 타임테이블" },
    { icon: "📍", title: "오시는 길", desc: "지도, 교통편, 주차 정보 등 접근성 안내" },
    { icon: "🎫", title: "참가 신청", desc: "온라인 사전등록, 티켓 구매 연동 기능" },
    { icon: "🎤", title: "출연진/연사", desc: "출연진, 연사, 참여 업체 소개 페이지" },
    { icon: "📸", title: "갤러리", desc: "이전 행사 사진, 영상 아카이브" },
    { icon: "📢", title: "공지사항", desc: "행사 관련 소식 및 업데이트 게시판" },
  ]

  const pricing = [
    { name: "소규모 행사", price: "60만원", features: ["원페이지 구성", "행사 소개", "일정 안내", "오시는 길", "2주 내 제작"] },
    { name: "지역 축제", price: "120만원", features: ["6페이지 구성", "프로그램 타임테이블", "참가 신청 폼", "갤러리", "공지사항"], popular: true },
    { name: "대규모 컨퍼런스", price: "200만원", features: ["무제한 페이지", "예약 시스템 연동", "연사 프로필", "다국어 지원", "라이브 스트리밍 연동"] },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-pink-500 to-rose-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">업종별 제안</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              행사/축제
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              행사 및 축제를 위한 특별한 홈페이지
            </p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-white text-pink-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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
              <span className="text-pink-600 font-bold text-sm tracking-wider">FOR EVENT</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6">행사의 성공을 위한 홈페이지</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                지역 축제, 컨퍼런스, 전시회, 공연 등 각종 행사를 위한 전문 홈페이지를 제작합니다.
                방문자에게 필요한 모든 정보를 제공하고, 참가 신청까지 원스톱으로 진행할 수 있습니다.
              </p>
              <div className="flex gap-4">
                <Link to="/portfolio" className="px-6 py-3 bg-pink-100 text-pink-600 font-semibold rounded-lg hover:bg-pink-200 transition-all">
                  포트폴리오 보기
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-white/30 text-6xl">🎉</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-bold text-sm tracking-wider">FEATURES</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">필수 요소</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-pink-500 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">{feature.title}</h3>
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
            <span className="text-pink-600 font-bold text-sm tracking-wider">PRICING</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">패키지 가격</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div key={idx} className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-2xl scale-105' : 'bg-gray-50 hover:shadow-xl'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-gray-900 text-sm font-bold rounded-full shadow-lg">
                    추천
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className={`text-4xl font-black mb-6 ${plan.popular ? 'text-white' : 'text-pink-600'}`}>
                  {plan.price}<span className="text-lg font-normal opacity-60">~</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 mr-3 ${plan.popular ? 'text-pink-200' : 'text-pink-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 ${plan.popular ? 'bg-white text-pink-600 hover:bg-gray-100' : 'bg-gradient-to-r from-pink-500 to-rose-600 text-white hover:shadow-lg'} hover:scale-105`}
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
          <h2 className="text-4xl font-black mb-4">행사 홈페이지 상담</h2>
          <p className="text-xl text-gray-300 mb-8">행사 성격에 맞는 맞춤 상담을 받아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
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

export default ProposalEvent
