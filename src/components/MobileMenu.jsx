import { Link } from 'react-router-dom'

function MobileMenu({ isOpen, onClose }) {
  const menuItems = [
    { to: "/about", label: "프리미엄웹 소개" },
    { to: "/service-web", label: "홈페이지 제작" },
    { to: "/service-renewal", label: "홈페이지 리뉴얼" },
    { to: "/service-manage", label: "관리 대행" },
    { to: "/portfolio", label: "포트폴리오" },
    { to: "/store", label: "스토어" },
    { to: "/faq", label: "고객지원" },
    { to: "/column", label: "칼럼" },
    { to: "/contact", label: "문의하기" },
  ]

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Menu Panel - undesigning style */}
      <aside 
        className={`fixed top-0 right-0 w-full max-w-md h-full bg-gray-900 z-50 transform transition-all duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <span className="text-xl font-bold text-white">프리미엄웹</span>
          <button 
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-primary-600 transition-all duration-300"
            onClick={onClose}
            aria-label="메뉴 닫기"
          >
            <div className="w-5 h-5 relative">
              <span className="absolute top-1/2 left-0 w-full h-0.5 bg-white rounded-full rotate-45 -translate-y-1/2"></span>
              <span className="absolute top-1/2 left-0 w-full h-0.5 bg-white rounded-full -rotate-45 -translate-y-1/2"></span>
            </div>
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="p-6 overflow-y-auto h-[calc(100%-180px)]">
          <ul className="space-y-1">
            {menuItems.map((item, idx) => (
              <li key={idx} style={{ transitionDelay: `${idx * 50}ms` }} className={`transform transition-all duration-500 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                <Link 
                  to={item.to} 
                  onClick={onClose}
                  className="group flex items-center py-4 px-4 text-lg font-medium text-white/80 rounded-xl transition-all duration-300 hover:bg-white/10 hover:text-white hover:pl-6"
                >
                  <span className="w-0 h-0.5 bg-primary-400 mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-300"></span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-gray-900">
          <Link 
            to="/contact" 
            onClick={onClose}
            className="group relative block w-full py-4 bg-gradient-to-r from-primary-600 to-sky-600 text-white text-center font-bold rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_10px_40px_rgba(13,148,136,0.5)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              상담 받기
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </Link>
        </div>
      </aside>
    </>
  )
}

export default MobileMenu
