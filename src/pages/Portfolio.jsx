import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("전체")
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentPreviewUrl, setCurrentPreviewUrl] = useState("")

  useEffect(() => {
    document.title = '포트폴리오 - 프리미엄웹'
  }, [])

  const categories = ["전체", "기업 홈페이지", "쇼핑몰", "원페이지", "랜딩페이지", "공공기관"]

  const portfolioData = [
    { name: "법무법인 다솔", category: "기업 홈페이지", desc: "전문적인 이미지의 법률사무소 홈페이지", color: "from-blue-500 to-indigo-600", previewUrl: "https://ko.wikipedia.org/wiki/위키백과:대문" },
    { name: "다인소프트", category: "쇼핑몰", desc: "IT 솔루션 기업 쇼핑몰", color: "from-purple-500 to-pink-600" },
    { name: "서울목동청소년센터", category: "공공기관", desc: "청소년 교육기관 정보 제공 사이트", color: "from-green-500 to-primary-600" },
    { name: "화인기술연구소", category: "원페이지", desc: "기술 연구소 소개 원페이지", color: "from-orange-500 to-red-600" },
    { name: "이음문화재단", category: "기업 홈페이지", desc: "문화예술 재단 공식 홈페이지", color: "from-primary-500 to-sky-600" },
    { name: "동행복권", category: "쇼핑몰", desc: "복권 판매 및 정보 제공 사이트", color: "from-yellow-500 to-orange-600" },
    { name: "신한교육센터", category: "기업 홈페이지", desc: "교육기관 통합 정보 시스템", color: "from-indigo-500 to-purple-600" },
    { name: "법무법인 정", category: "원페이지", desc: "법률 서비스 소개 랜딩페이지", color: "from-sky-500 to-blue-600" },
    { name: "CJ푸드빌 HAN'S", category: "기업 홈페이지", desc: "프리미엄 레스토랑 브랜드 사이트", color: "from-red-500 to-pink-600" },
    { name: "현대차그룹 H-JUMP", category: "랜딩페이지", desc: "사회공헌 프로그램 소개 페이지", color: "from-gray-600 to-gray-800" },
    { name: "롯데칠성 그린위드", category: "기업 홈페이지", desc: "친환경 브랜드 캠페인 사이트", color: "from-green-600 to-emerald-600" },
    { name: "해양경찰청", category: "공공기관", desc: "해양경찰 채용 정보 사이트", color: "from-blue-600 to-sky-600" },
  ]

  const filteredItems = activeFilter === "전체" 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeFilter)

  // Function to open modal
  const openPreview = (url) => {
    if (!url) {
      alert("미리보기가 준비되지 않은 프로젝트입니다.")
      return
    }
    setCurrentPreviewUrl(url)
    setIsModalOpen(true)
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden"
  }

  // Function to close modal
  const closePreview = () => {
    setIsModalOpen(false)
    setCurrentPreviewUrl("")
    // Restore body scroll
    document.body.style.overflow = "auto"
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute w-full h-full opacity-30" style={{ backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.03) 50%, transparent 52%)', backgroundSize: '20px 20px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full mb-6">PORTFOLIO</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              포트폴리오
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              프리미엄웹이 만든 다양한 프로젝트를 확인하세요
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2,187+", label: "누적 프로젝트" },
              { value: "1,850+", label: "클라이언트" },
              { value: "98%", label: "만족도" },
              { value: "5년+", label: "업력" },
            ].map((stat, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="text-3xl font-black text-gray-900 group-hover:text-primary-600 transition-colors">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button 
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeFilter === category 
                    ? 'bg-gradient-to-r from-primary-600 to-sky-600 text-white shadow-lg scale-105' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <div 
                key={idx} 
                className="group cursor-pointer"
                onClick={() => openPreview(item.previewUrl)}
              >
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${item.color} mb-4 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/20 text-5xl font-black group-hover:scale-110 transition-transform duration-500">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <button 
                        className="px-6 py-3 bg-white text-gray-900 font-bold rounded-full hover:bg-primary-50 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation()
                          openPreview(item.previewUrl)
                        }}
                      >
                        자세히 보기
                      </button>
                    </div>
                  </div>
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
                <div className="px-2">
                  <span className="text-primary-600 text-sm font-semibold">{item.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2 group-hover:text-primary-600 transition-colors">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-bold text-sm tracking-wider">OUR PARTNERS</span>
            <h2 className="text-3xl font-black text-gray-900 mt-2">함께한 파트너사</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {['삼성', 'LG', '현대', 'CJ', '롯데', '네이버', '카카오', '쿠팡'].map((partner, idx) => (
              <div key={idx} className="px-8 py-4 bg-gray-100 rounded-xl text-gray-500 font-bold hover:bg-primary-50 hover:text-primary-600 transition-all duration-300 cursor-pointer">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">다음 프로젝트의 주인공이 되세요</h2>
          <p className="text-xl text-white/80 mb-8">프리미엄웹과 함께 멋진 홈페이지를 만들어 보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-white text-primary-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            프로젝트 의뢰하기
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Website Preview Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closePreview}></div>
          <div className="relative w-full max-w-[1400px] h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col animate-fadeIn">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-2 space-x-2">
                <div className="flex gap-2 mr-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="px-4 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-500 flex items-center gap-2 min-w-[300px]">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  {currentPreviewUrl}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a href={currentPreviewUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">
                  새 창으로 열기 
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
                <button onClick={closePreview} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            {/* Modal Content - Iframe */}
            <div className="flex-1 bg-gray-100 relative">
              <iframe 
                src={currentPreviewUrl} 
                className="w-full h-full border-0"
                title="Website Preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Portfolio
