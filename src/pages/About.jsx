import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function About() {
  const [counts, setCounts] = useState({ projects: 0, clients: 0, satisfaction: 0 })

  useEffect(() => {
    document.title = '프리미엄웹 소개 - 프리미엄웹'
    
    const interval = setInterval(() => {
      setCounts(prev => ({
        projects: prev.projects < 2187 ? prev.projects + 50 : 2187,
        clients: prev.clients < 1850 ? prev.clients + 40 : 1850,
        satisfaction: prev.satisfaction < 98 ? prev.satisfaction + 2 : 98,
      }))
    }, 30)

    return () => clearInterval(interval)
  }, [])

  const values = [
    { 
      icon: (
        <svg className="w-12 h-12 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ), 
      title: "맞춤형 디자인", 
      desc: "템플릿 없이 고객 브랜드에 맞춰 처음부터 제작합니다." 
    },
    { 
      icon: (
        <svg className="w-12 h-12 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ), 
      title: "합리적 가격", 
      desc: "고퀄리티 홈페이지를 합리적인 비용으로 제공합니다." 
    },
    { 
      icon: (
        <svg className="w-12 h-12 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ), 
      title: "빠른 제작", 
      desc: "2~4주 내에 완성도 높은 홈페이지를 제작합니다." 
    },
    { 
      icon: (
        <svg className="w-12 h-12 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ), 
      title: "책임지는 파트너십", 
      desc: "모든 문제에 주체적으로 책임지고 해결합니다." 
    },
  ]

  const team = [
    { role: "기획팀", desc: "고객의 니즈를 분석하고 최적의 기획안을 제시합니다." },
    { role: "디자인팀", desc: "브랜드 아이덴티티를 담은 감각적인 디자인을 만듭니다." },
    { role: "개발팀", desc: "안정적이고 빠른 웹사이트를 구현합니다." },
    { role: "CS팀", desc: "체계적인 스케줄 관리와 빠른 피드백을 제공합니다." },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full mb-6">ABOUT US</span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-snug">
              시각디자인을 연구하다
              <br />
              <span className="bg-gradient-to-r from-primary-400 to-sky-400 bg-clip-text text-transparent">디자인 연구소, 프리미엄웹</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              템플릿 활용없이 빈화면에서부터 고객의 브랜드에 알맞게 처음부터 제작합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { value: counts.projects.toLocaleString(), suffix: "+", label: "누적 프로젝트", icon: "📁" },
              { value: counts.clients.toLocaleString(), suffix: "+", label: "누적 클라이언트", icon: "👥" },
              { value: counts.satisfaction, suffix: "%", label: "고객 만족도", icon: "⭐" },
            ].map((stat, idx) => (
              <div key={idx} className="group text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-gradient-to-br hover:from-primary-50 hover:to-sky-50 dark:hover:from-primary-900/30 dark:hover:to-sky-900/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
                <div className="text-5xl font-black text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {stat.value}<span className="text-primary-500 dark:text-primary-400">{stat.suffix}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">OUR MISSION</span>
              <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 mb-6 leading-snug">
                프리미엄웹은 단순한 제작 업체가 아닙니다
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                우리는 시각디자인을 연구하고, 고객의 브랜드 가치를 높이는 것을 목표로 합니다. 
                마케팅 노하우를 담은 카피라이팅부터 업종별 맞춤 디자인까지, 다양한 레이아웃을 연구하여 제작합니다.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                그래서 우리가 만든 모든 홈페이지는 세상에 단 하나뿐인 독창적인 디자인입니다.
              </p>
              <Link 
                to="/contact"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-sky-600 text-white font-bold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                프로젝트 문의하기
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "01", text: "지속가능한 디자인" },
                { num: "02", text: "책임지는 파트너십" },
                { num: "03", text: "체계적인 프로세스" },
                { num: "04", text: "무제한 수정 지원" },
              ].map((item, idx) => (
                <div key={idx} className="group bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                  <span className="text-5xl font-black text-primary-100 dark:text-primary-900 group-hover:text-primary-200 dark:group-hover:text-primary-800 transition-colors">{item.num}</span>
                  <p className="text-gray-900 dark:text-white font-bold mt-2 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">CORE VALUES</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 leading-snug">프리미엄웹의 핵심 가치</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="group text-center p-8 border border-gray-100 dark:border-gray-700 rounded-2xl hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-100 to-sky-100 dark:from-primary-900/50 dark:to-sky-900/50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-400 font-bold text-sm tracking-wider">OUR TEAM</span>
            <h2 className="text-4xl font-black mt-6 leading-snug">전문 팀 구성</h2>
            <p className="text-gray-400 mt-4">프로젝트 성격에 따라 전문 팀이 배정됩니다</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="group bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary-500/50 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-sky-500 rounded-2xl flex items-center justify-center text-2xl font-black text-white mb-6 group-hover:scale-110 transition-transform">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-400 transition-colors">{member.role}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-600 dark:text-primary-400 font-bold text-sm tracking-wider">COMPANY INFO</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-6 leading-snug">회사 정보</h2>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "상호명", value: "주식회사 프리미엄웹" },
                { label: "대표자명", value: "홍길동" },
                { label: "사업자등록번호", value: "000-00-00000" },
                { label: "통신판매업신고", value: "2025-서울강남-0000" },
                { label: "연락처", value: "1600-9715" },
                { label: "이메일", value: "info@premiumweb.kr" },
                { label: "주소", value: "서울특별시 강남구 테헤란로 123, 10층" },
              ].map((info, idx) => (
                <div key={idx} className="flex items-center py-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <span className="w-32 text-sm font-bold text-gray-500 dark:text-gray-400">{info.label}</span>
                  <span className="text-gray-900 dark:text-white">{info.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-sky-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shine"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-black mb-4">프리미엄웹과 함께하세요</h2>
          <p className="text-xl text-white/80 mb-8">지금 바로 무료 상담을 받아보세요</p>
          <Link 
            to="/contact"
            className="group inline-flex items-center px-10 py-5 bg-white text-primary-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            무료 상담 신청하기
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shine { animation: shine 3s ease-in-out infinite; }
      `}</style>
    </div>
  )
}

export default About
