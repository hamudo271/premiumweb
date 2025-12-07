import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function StoreAddon() {
  useEffect(() => {
    document.title = '스토어 - 추가기능 - 프리미엄웹'
  }, [])

  const addons = [
    { icon: "📧", name: "뉴스레터 시스템", price: "30만원", unit: "~", desc: "이메일 구독 폼, 자동 발송, 구독자 관리 기능", category: "마케팅" },
    { icon: "💬", name: "채팅 상담", price: "20만원", unit: "~", desc: "실시간 채팅 상담 기능 연동 (카카오톡, 채널톡 등)", category: "고객 지원" },
    { icon: "📅", name: "예약 시스템", price: "50만원", unit: "~", desc: "온라인 예약 접수, 일정 관리, 알림 기능", category: "기능" },
    { icon: "🌐", name: "다국어 지원", price: "40만원", unit: "~", desc: "영어, 중국어, 일본어 등 다국어 페이지 제작", category: "기능" },
    { icon: "📱", name: "팝업 기능", price: "10만원", unit: "~", desc: "공지사항 팝업, 이벤트 팝업 관리 기능", category: "마케팅" },
    { icon: "🎥", name: "동영상 배경", price: "15만원", unit: "~", desc: "메인 페이지 동영상 배경 적용", category: "디자인" },
    { icon: "📊", name: "통계 연동", price: "10만원", unit: "~", desc: "Google Analytics, 네이버 애널리틱스 연동", category: "분석" },
    { icon: "🔗", name: "SNS 연동", price: "15만원", unit: "~", desc: "인스타그램, 페이스북 피드 연동", category: "마케팅" },
    { icon: "📄", name: "추가 페이지", price: "20만원", unit: "/1p", desc: "기본 제작 범위 외 추가 페이지 제작", category: "기능" },
    { icon: "🔍", name: "SEO 패키지", price: "30만원", unit: "~", desc: "검색엔진 최적화 심화 설정", category: "마케팅" },
    { icon: "🛒", name: "결제 연동", price: "50만원", unit: "~", desc: "PG사 결제 시스템 연동", category: "기능" },
    { icon: "📝", name: "게시판 기능", price: "20만원", unit: "/1개", desc: "공지사항, FAQ, 갤러리 등 게시판 추가", category: "기능" },
  ]

  const categories = ["전체", "마케팅", "기능", "디자인", "분석", "고객 지원"]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-purple-600 to-pink-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-sm font-semibold rounded-full mb-6">STORE</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              추가기능
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              홈페이지에 필요한 다양한 기능을 추가하세요
            </p>
          </div>
        </div>
      </section>

      {/* Addons Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, idx) => (
              <button 
                key={idx}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  idx === 0 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {addons.map((addon, idx) => (
              <div key={idx} className="group p-6 bg-white rounded-2xl shadow hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-2xl group-hover:bg-purple-500 group-hover:scale-110 transition-all duration-300">
                    {addon.icon}
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full group-hover:bg-purple-100 group-hover:text-purple-600 transition-all">
                    {addon.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">{addon.name}</h3>
                <div className="text-2xl font-black text-purple-600 mb-3">{addon.price}<span className="text-sm font-normal text-gray-500">{addon.unit}</span></div>
                <p className="text-sm text-gray-600 mb-4">{addon.desc}</p>
                <Link 
                  to="/contact"
                  className="block w-full py-3 text-center bg-gray-100 text-gray-700 font-semibold rounded-xl group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:text-white transition-all duration-300"
                >
                  문의하기
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Request */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-12">
            <span className="text-6xl mb-6 block">🛠️</span>
            <h2 className="text-3xl font-black text-gray-900 mb-4">필요한 기능이 없으신가요?</h2>
            <p className="text-gray-600 mb-8">목록에 없는 기능도 문의 주시면 맞춤 개발이 가능합니다</p>
            <Link 
              to="/contact"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              맞춤 기능 문의하기
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">함께 이용하면 좋아요</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "유지보수", desc: "안정적인 운영을 위한 정기 관리 서비스", link: "/store", color: "from-primary-500 to-sky-500" },
              { title: "홈페이지 제작", desc: "처음부터 맞춤 제작하는 프리미엄 홈페이지", link: "/service-web", color: "from-blue-500 to-indigo-500" },
              { title: "홈페이지 리뉴얼", desc: "오래된 홈페이지를 최신 트렌드로", link: "/service-renewal", color: "from-orange-500 to-red-500" },
            ].map((item, idx) => (
              <Link key={idx} to={item.link} className="group bg-white rounded-2xl p-8 shadow hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className={`w-full h-32 bg-gradient-to-br ${item.color} rounded-xl mb-6 flex items-center justify-center`}>
                  <span className="text-white/30 text-4xl font-black">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default StoreAddon
