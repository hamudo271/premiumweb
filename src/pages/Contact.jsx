import { useEffect, useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    deadline: '',
    message: ''
  })
  const [step, setStep] = useState(1)

  useEffect(() => {
    document.title = '문의하기 - 프리미엄웹'
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.')
  }

  const services = [
    { value: "homepage", label: "홈페이지 제작", icon: "🌐" },
    { value: "shopping", label: "쇼핑몰 제작", icon: "🛒" },
    { value: "renewal", label: "홈페이지 리뉴얼", icon: "🔄" },
    { value: "manage", label: "관리 대행", icon: "🛠️" },
    { value: "onepage", label: "원페이지", icon: "📄" },
    { value: "other", label: "기타", icon: "💬" },
  ]

  const budgets = [
    { value: "under50", label: "50만원 미만" },
    { value: "50-100", label: "50~100만원" },
    { value: "100-200", label: "100~200만원" },
    { value: "200-500", label: "200~500만원" },
    { value: "over500", label: "500만원 이상" },
    { value: "unknown", label: "미정" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full mb-6">CONTACT</span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              프로젝트 문의하기
            </h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto">
              프로젝트에 대해 편하게 문의해 주세요. 빠른 시일 내에 연락드리겠습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">연락처 정보</h3>
                <div className="space-y-6">
                  {[
                    { icon: "📞", title: "전화 상담", value: "1600-9715", link: "tel:1600-9715" },
                    { icon: "📧", title: "이메일", value: "info@premiumweb.kr", link: "mailto:info@premiumweb.kr" },
                    { icon: "⏰", title: "운영 시간", value: "평일 10:00 ~ 18:00", sub: "점심 12:00 ~ 13:00" },
                    { icon: "📍", title: "주소", value: "서울특별시 강남구 테헤란로 123, 10층" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-xl group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 group-hover:scale-110 transition-all">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
                        {item.link ? (
                          <a href={item.link} className="text-gray-900 dark:text-white font-semibold hover:text-primary-600 dark:hover:text-primary-400 transition-colors">{item.value}</a>
                        ) : (
                          <p className="text-gray-900 dark:text-white font-semibold">{item.value}</p>
                        )}
                        {item.sub && <p className="text-sm text-gray-500 dark:text-gray-400">{item.sub}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Resources */}
              <div className="bg-gradient-to-br from-primary-600 to-sky-600 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6">빠른 자료실</h3>
                <div className="space-y-3">
                  {['회사소개서', '사전기획안', '통장사본', '사업자등록증'].map((item, idx) => (
                    <a key={idx} href="#" className="group flex items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                      <svg className="w-5 h-5 mr-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="font-medium group-hover:translate-x-1 transition-transform">{item}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">문의 양식</h3>
                  <div className="flex gap-2">
                    {[1, 2].map(s => (
                      <div key={s} className={`w-10 h-2 rounded-full transition-all ${step >= s ? 'bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  {step === 1 && (
                    <div className="space-y-6 animate-fadeIn">
                      {/* Service Selection */}
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-3">문의 서비스 *</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {services.map(service => (
                            <label 
                              key={service.value}
                              className={`group flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${formData.service === service.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                            >
                              <input
                                type="radio"
                                name="service"
                                value={service.value}
                                checked={formData.service === service.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <span className="text-2xl mr-3">{service.icon}</span>
                              <span className={`font-medium ${formData.service === service.value ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-200'}`}>{service.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-3">예상 예산</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {budgets.map(budget => (
                            <label 
                              key={budget.value}
                              className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 text-center ${formData.budget === budget.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700'}`}
                            >
                              <input
                                type="radio"
                                name="budget"
                                value={budget.value}
                                checked={formData.budget === budget.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <span className={`font-medium ${formData.budget === budget.value ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-200'}`}>{budget.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full py-4 bg-gradient-to-r from-primary-600 to-sky-600 text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                      >
                        다음 단계
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">이름 / 담당자명 *</label>
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="이름을 입력하세요"
                            required
                            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl focus:border-primary-500 focus:ring-0 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">연락처 *</label>
                          <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="010-0000-0000"
                            required
                            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl focus:border-primary-500 focus:ring-0 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">이메일</label>
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@example.com"
                            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl focus:border-primary-500 focus:ring-0 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">회사명</label>
                          <input 
                            type="text" 
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="회사명을 입력하세요"
                            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl focus:border-primary-500 focus:ring-0 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">문의 내용 *</label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="프로젝트에 대해 자세히 설명해 주세요"
                          required
                          rows="5"
                          className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl focus:border-primary-500 focus:ring-0 transition-colors resize-none"
                        ></textarea>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 py-4 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                        >
                          이전
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-4 bg-gradient-to-r from-primary-600 to-sky-600 text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                        >
                          문의하기
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  )
}

export default Contact
