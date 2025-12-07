import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Faq() {
  const [activeFilter, setActiveFilter] = useState("전체")
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    document.title = '자주묻는질문 - 프리미엄웹'
  }, [])

  const categories = ["전체", "제작 관련", "비용 관련", "관리 관련", "기타"]

  const faqData = [
    { question: "제작기간은 어떻게 될까요?", answer: "기본 제작 기간은 약 2~4주 소요됩니다. 제작 기간은 홈페이지의 구성과 페이지 수, 준비 자료의 제공 여부에 따라 달라질 수 있습니다. 자세한 일정은 상담 시 안내드리며, 고객님 일정에 맞춰 최대한 맞춰드리고 있습니다! 😊", category: "제작 관련" },
    { question: "제작기간을 앞당길 수 있나요?", answer: "네, 가능합니다. 제작기간 단축을 원하시는 경우 일주일 단축당 20만원의 추가 비용이 발생합니다. 긴급 제작이 필요한 경우, 원하시는 일정에 맞춰 최대한 맞춰드리니 편하게 상담 요청해주세요! 😊", category: "제작 관련" },
    { question: "별도로 발생하는 비용은 무엇이 있나요?", answer: "홈페이지 제작 비용 외에 호스팅 비용, 도메인 비용, SSL 보안 인증서 비용이 별도로 발생할 수 있습니다. 단, 처음 계약한 제작 범위 내 수정은 추가 비용 없이 무제한 제공됩니다.", category: "비용 관련" },
    { question: "홈페이지 제작 전 무엇을 준비해야 하나요?", answer: "프리미엄웹에서 제공하는 사전기획안을 작성해주시면 됩니다. 혹시 준비가 어려우시면 상담을 통해 함께 정리해드리니 너무 걱정하지 않으셔도 됩니다. 처음부터 끝까지 편하게 진행하실 수 있도록 도와드립니다! 😊", category: "제작 관련" },
    { question: "초보자도 관리할 수 있을까요?", answer: "네, 물론입니다! 홈페이지 제작 후 누구나 쉽게 관리하실 수 있도록 자세한 안내와 함께 1:1 교육을 지원해드립니다. 간단한 이미지, 글자 수정부터 새로운 게시글 등록까지 비전문가도 직접 관리 가능한 방식으로 제작해드리니 걱정하지 않으셔도 됩니다.", category: "관리 관련" },
    { question: "수정은 얼마나 가능한가요?", answer: "저희는 기본적으로 '무제한 수정'을 제공하고 있습니다. 홈페이지가 완성될 때까지 고객님이 만족하실 때까지 계속 수정해드립니다. 다만, 처음 계약된 페이지 수와 구성 범위 내에서의 수정이며, 새로운 페이지 추가나 기능 개발 등은 별도 비용이 발생할 수 있습니다.", category: "제작 관련" },
    { question: "추가비용이 발생할 수도 있나요?", answer: "홈페이지 유지에 필요한 호스팅, SSL, 도메인 비용을 제외하고, 제작에 대한 추가 비용은 일체 없습니다. 처음 상담 시 안내드린 제작 범위와 내용에 따라 진행되며, 추가 페이지 제작, 신규 기능 개발 등 계약 외 요청 사항이 있을 경우에만 별도 협의 후 진행됩니다.", category: "비용 관련" },
    { question: "결제는 어떻게 진행되나요?", answer: "계약금(50%)과 잔금(50%)으로 나누어 진행됩니다. 계약금은 계약 시, 잔금은 사이트 오픈 전에 입금해 주시면 됩니다. 카드결제, 무통장입금 모두 가능합니다.", category: "비용 관련" },
    { question: "완성 후 수정이 필요하면 어떻게 하나요?", answer: "제작 완료 후에도 유지보수 서비스를 통해 수정 지원을 받으실 수 있습니다. 간단한 수정은 기본 유지보수에 포함되며, 대규모 수정은 별도 협의 후 진행됩니다.", category: "관리 관련" },
    { question: "호스팅과 도메인은 어떻게 되나요?", answer: "호스팅과 도메인은 고객님 명의로 직접 등록을 권장드립니다. 저희가 대행 등록도 가능하며, 이 경우 관리 편의를 위해 저희 측에서 관리해 드립니다.", category: "기타" },
  ]

  const filteredFaq = activeFilter === "전체" 
    ? faqData 
    : faqData.filter(item => item.category === activeFilter)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full mb-6">FAQ</span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              자주 묻는 질문
            </h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto">
              궁금하신 점을 빠르게 확인하세요
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button 
                key={category}
                onClick={() => { setActiveFilter(category); setOpenFaq(null); }}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeFilter === category 
                    ? 'bg-gradient-to-r from-primary-600 to-sky-600 text-white shadow-lg' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFaq.map((faq, idx) => (
              <div 
                key={idx}
                className={`bg-white rounded-2xl overflow-hidden transition-all duration-500 ${openFaq === idx ? 'shadow-xl ring-2 ring-primary-500' : 'shadow hover:shadow-lg'}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${openFaq === idx ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      Q
                    </span>
                    <span className={`font-semibold transition-colors ${openFaq === idx ? 'text-primary-600' : 'text-gray-900'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${openFaq === idx ? 'bg-primary-100 rotate-180' : 'bg-gray-100'}`}>
                    <svg className={`w-5 h-5 transition-colors ${openFaq === idx ? 'text-primary-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === idx ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-6 pb-6 pl-[4.5rem]">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    <span className="inline-block mt-4 px-3 py-1 bg-primary-50 text-primary-600 text-xs font-semibold rounded-full">
                      {faq.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute w-[300px] h-[300px] bg-primary-500 rounded-full blur-3xl -top-20 -right-20"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-4">더 궁금한 점이 있으신가요?</h2>
              <p className="text-gray-300 mb-8">언제든지 편하게 문의해 주세요</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-sky-500 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  문의하기
                </Link>
                <a 
                  href="tel:1600-9715"
                  className="inline-flex items-center px-8 py-4 bg-white/10 border border-white/30 text-white font-bold rounded-full hover:bg-white/20 transition-all duration-300"
                >
                  📞 1600-9715
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Faq
