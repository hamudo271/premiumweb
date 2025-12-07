import { useEffect, useRef } from 'react'

const reviewsData = [
  {
    text: "처음이라 걱정이 많았는데, 친절한 상담과 합리적인 가격 덕분에 멋진 홈페이지를 완성할 수 있었습니다.",
    company: "법무법인 다*",
    type: "홈페이지 제작"
  },
  {
    title: "가격 대비 높은 퀄리티",
    text: "다른 업체들은 가격이 터무니없이 비쌌는데, 합리적인 비용으로 고퀄리티의 홈페이지를 만들어 주셔서 정말 만족스러웠어요.",
    company: "다*소프트",
    type: "쇼핑몰 제작"
  },
  {
    title: "빠른 제작과 훌륭한 결과물",
    text: "급하게 의뢰했는데도 불구하고 예상보다 빨리, 그리고 훌륭하게 홈페이지를 완성해 주셔서 정말 감사드립니다.",
    company: "서울목동*소년센터",
    type: "홈페이지 제작"
  },
  {
    title: "예산 절감과 고퀄리티",
    text: "프리미엄웹 덕분에 예산을 절감하면서도 고퀄리티의 독립형 홈페이지를 제작할 수 있었습니다.",
    company: "화*기술연구소",
    type: "원페이지 제작"
  },
  {
    title: "저렴한 비용에 고퀄리티",
    text: "저렴한 비용에 반응형 홈페이지를 제작했어요.",
    company: "이*문화재단",
    type: "홈페이지 제작"
  },
  {
    title: "최적화된 반응형 홈페이지",
    text: "프리미엄웹에서 반응형 홈페이지로 PC, 태블릿, 모바일에서도 최적화된 화면을 볼 수 있게 되었어요.",
    company: "동행복*",
    type: "쇼핑몰 제작"
  },
  {
    title: "정말 감사합니다!",
    text: "프리미엄웹을 통해 쉽게 홈페이지를 제작할 수 있었어요.",
    company: "신*교육센터",
    type: "홈페이지 제작"
  },
  {
    title: "신속한 대응과 세심한 유지보수",
    text: "급하게 의뢰했는데도 빠른 대응과 세심한 유지보수 서비스가 정말 만족스러웠어요.",
    company: "법*법인 정",
    type: "원페이지 제작"
  },
  {
    title: "디자인이 정말 예뻐요.",
    text: "기능도 많고 사용하기 편리해요. 추천합니다!",
    company: "유*전자",
    type: "홈페이지 제작"
  },
  {
    title: "친절한 상담과 합리적인 가격",
    text: "디자인이 뛰어나고 다양한 디바이스에 최적화된 결과물에 매우 만족했습니다.",
    company: "법*법인 광",
    type: "홈페이지 제작"
  },
  {
    title: "다음에도 꼭 이용할께요.",
    text: "친절한 서비스에 감사합니다.",
    company: "한*무역",
    type: "쇼핑몰 제작"
  },
  {
    title: "최고의 결과물",
    text: "프리미엄웹 덕분에 멋진 웹사이트를 가지게 되었습니다.",
    company: "송*문화진흥원",
    type: "홈페이지 제작"
  }
]

function Reviews() {
  const trackRef = useRef(null)

  useEffect(() => {
    // 리뷰 카드 복제 (무한 스크롤)
    if (trackRef.current) {
      const track = trackRef.current
      const cards = track.innerHTML
      track.innerHTML = cards + cards
    }
  }, [])

  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="visually-hidden">고객 후기</h2>
      <div className="reviews-slider">
        <div className="reviews-track" ref={trackRef}>
          {reviewsData.map((review, index) => (
            <article className="review-card" key={index}>
              {review.title && <h3 className="review-title">{review.title}</h3>}
              <p className="review-text">{review.text}</p>
              <div className="review-info">
                <span className="review-company">{review.company}</span>
                <span className="review-type">{review.type}</span>
              </div>
              <div className="review-stars" aria-label="별점 5점">★★★★★</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews

