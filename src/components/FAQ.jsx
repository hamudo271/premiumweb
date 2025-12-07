import { useState } from 'react'

const faqData = [
  {
    question: "제작기간은 어떻게 될까요?",
    answer: "기본 제작 기간은 약 2~4주 소요됩니다. 제작 기간은 홈페이지의 구성과 페이지 수, 준비 자료의 제공 여부에 따라 달라질 수 있습니다. 자세한 일정은 상담 시 안내드리며, 고객님 일정에 맞춰 최대한 맞춰드리고 있습니다! 😊"
  },
  {
    question: "제작기간을 앞당길 수 있나요?",
    answer: "네, 가능합니다. 제작기간 단축을 원하시는 경우 일주일 단축당 20만원의 추가 비용이 발생합니다. 긴급 제작이 필요한 경우, 원하시는 일정에 맞춰 최대한 맞춰드리니 편하게 상담 요청해주세요! 😊"
  },
  {
    question: "별도로 발생하는 비용은 무엇이 있나요?",
    answer: "홈페이지 제작 비용 외에 호스팅 비용, 도메인 비용, SSL 보안 인증서 비용이 별도로 발생할 수 있습니다. 단, 처음 계약한 제작 범위 내 수정은 추가 비용 없이 무제한 제공됩니다."
  },
  {
    question: "홈페이지 제작 전 무엇을 준비해야 하나요?",
    answer: "프리미엄웹에서 제공하는 사전기획안을 작성해주시면 됩니다. 혹시 준비가 어려우시면 상담을 통해 함께 정리해드리니 너무 걱정하지 않으셔도 됩니다. 처음부터 끝까지 편하게 진행하실 수 있도록 도와드립니다! 😊"
  },
  {
    question: "초보자도 관리할 수 있을까요?",
    answer: "네, 물론입니다! 홈페이지 제작 후 누구나 쉽게 관리하실 수 있도록 자세한 안내와 함께 1:1 교육을 지원해드립니다. 간단한 이미지, 글자 수정부터 새로운 게시글 등록까지 비전문가도 직접 관리 가능한 방식으로 제작해드리니 걱정하지 않으셔도 됩니다."
  },
  {
    question: "수정은 얼마나 가능한가요?",
    answer: "저희는 기본적으로 무제한 수정을 제공하고 있습니다. 홈페이지가 완성될 때까지 고객님이 만족하실 때까지 계속 수정해드립니다. 다만, 처음 계약된 페이지 수와 구성 범위 내에서의 수정이며, 새로운 페이지 추가나 기능 개발 등은 별도 비용이 발생할 수 있습니다."
  },
  {
    question: "추가비용이 발생할 수도 있나요?",
    answer: "홈페이지 유지에 필요한 호스팅, SSL, 도메인 비용을 제외하고, 제작에 대한 추가 비용은 일체 없습니다. 처음 상담 시 안내드린 제작 범위와 내용에 따라 진행되며, 추가 페이지 제작, 신규 기능 개발 등 계약 외 요청 사항이 있을 경우에만 별도 협의 후 진행됩니다."
  }
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="container">
        <h2 id="faq-title" className="section-title-center">
          궁금하신 점이 있으시다면 편하게 문의를 남겨주세요.
        </h2>
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`} 
              key={index}
            >
              <button 
                className="faq-question" 
                aria-expanded={activeIndex === index}
                onClick={() => toggleFaq(index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ

