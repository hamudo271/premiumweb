import { useEffect, useState } from 'react'

function Column() {
  const [activeCategory, setActiveCategory] = useState("전체")

  useEffect(() => {
    document.title = '칼럼 - 프리미엄웹'
  }, [])

  const categories = ["전체", "웹디자인", "SEO", "마케팅", "UX/UI", "개발"]

  const columns = [
    { category: "웹디자인", title: "2025년 웹디자인 트렌드 총정리", desc: "올해 주목해야 할 웹디자인 트렌드와 적용 방법을 알아봅니다.", date: "2025.11.25", readTime: "5분", color: "from-purple-500 to-pink-500" },
    { category: "SEO", title: "검색엔진 최적화, 이것만 알면 된다", desc: "홈페이지 SEO의 기본부터 고급 전략까지 상세히 설명합니다.", date: "2025.11.20", readTime: "8분", color: "from-blue-500 to-sky-500" },
    { category: "마케팅", title: "소규모 사업자를 위한 온라인 마케팅 전략", desc: "적은 예산으로 효과적인 온라인 마케팅을 진행하는 방법", date: "2025.11.15", readTime: "6분", color: "from-orange-500 to-red-500" },
    { category: "UX/UI", title: "사용자 경험을 높이는 웹사이트 설계법", desc: "방문자를 고객으로 전환시키는 UX 설계 노하우를 공개합니다.", date: "2025.11.10", readTime: "7분", color: "from-primary-500 to-green-500" },
    { category: "개발", title: "반응형 웹사이트가 중요한 이유", desc: "모바일 시대에 반응형 웹사이트가 필수인 이유를 알아봅니다.", date: "2025.11.05", readTime: "4분", color: "from-indigo-500 to-purple-500" },
    { category: "마케팅", title: "홈페이지로 브랜드 이미지 구축하기", desc: "웹사이트를 통해 브랜드 가치를 높이는 방법을 소개합니다.", date: "2025.10.30", readTime: "5분", color: "from-pink-500 to-rose-500" },
    { category: "웹디자인", title: "컬러 심리학: 웹사이트 색상 선택 가이드", desc: "브랜드와 타겟에 맞는 최적의 색상 조합을 찾는 방법", date: "2025.10.25", readTime: "6분", color: "from-yellow-500 to-orange-500" },
    { category: "SEO", title: "구글 SEO 알고리즘 업데이트 대응법", desc: "최신 구글 알고리즘 변화와 대응 전략을 알아봅니다.", date: "2025.10.20", readTime: "10분", color: "from-sky-500 to-blue-500" },
  ]

  const filteredColumns = activeCategory === "전체"
    ? columns
    : columns.filter(col => col.category === activeCategory)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full mb-6">COLUMN</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              칼럼
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              웹디자인과 마케팅에 대한 인사이트
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button 
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-gradient-to-r from-primary-600 to-sky-600 text-white shadow-lg' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredColumns.map((column, idx) => (
              <article key={idx} className="group cursor-pointer">
                <div className={`relative aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br ${column.color} mb-4 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/20 text-6xl font-black">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
                <div className="px-2">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-semibold rounded-full">{column.category}</span>
                    <span className="text-gray-400 text-sm">{column.readTime} 읽기</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">{column.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{column.desc}</p>
                  <span className="text-gray-400 text-sm">{column.date}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-primary-500 hover:text-primary-600 transition-all duration-300 hover:shadow-lg">
              더 보기
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">뉴스레터 구독</h2>
          <p className="text-xl text-white/80 mb-8">최신 웹디자인 트렌드와 마케팅 인사이트를 받아보세요</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="이메일을 입력하세요"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <button className="px-8 py-4 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105">
              구독하기
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Column
