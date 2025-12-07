import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  // Calculate next month for urgency
  const today = new Date();
  const nextMonth = new Date(today.setMonth(today.getMonth() + 1));
  const monthString = `${nextMonth.getFullYear()}년 ${nextMonth.getMonth() + 1}월`;

  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero Section - Urgency & Impact */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#0a192f] overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a192f] via-[#112240] to-[#0a192f]"></div>
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary-900/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-sky-900/20 rounded-full blur-[100px] animate-pulse delay-700"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "50px 50px" }}></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up" data-aos="fade-down">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-red-400 font-bold text-sm tracking-wide">
              {monthString} 프로젝트 T/O : 마감임박 (잔여 2건)
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-[40px] leading-tight" data-aos="fade-up" data-aos-delay="100">
            <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-gray-400 mb-6">사업 확장을 위한 가장 확실한 투자</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-primary-400 to-sky-400 font-black">매출, 올라갈 때까지</span>
            <br />
            책임지고 만듭니다
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            단순히 예쁜 홈페이지가 아닙니다.<br className="hidden md:block"/>
            <strong>고객의 DB를 확보</strong>하고 <strong>매출로 연결</strong>되는 <br className="md:hidden"/>비즈니스 파트너가 되어드립니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="300">
            <Link to="/contact" className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-primary-600/30 transform hover:-translate-y-1 text-lg">
              무료 견적 요청하기
            </Link>
            <Link to="/portfolio" className="px-8 py-4 bg-transparent border border-gray-600 text-white hover:bg-white hover:text-gray-900 font-bold rounded-lg transition-all duration-300 transform hover:-translate-y-1 text-lg">
              성공 사례 확인
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Infinite Ticker - Social Proof */}
      <section className="bg-white border-b border-gray-100 dark:bg-gray-900 dark:border-gray-800 py-6 overflow-hidden">
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8].map((item, idx) => (
              <span key={idx} className="text-xl md:text-2xl font-black text-gray-300 dark:text-gray-700 uppercase tracking-widest hover:text-primary-500 transition-colors cursor-default">
                PARTNER {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Comparison Section - Why Choose Us */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-primary-400 font-bold tracking-widest uppercase mb-4">COMPETITIVENESS</h2>
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              왜 많은 대표님들이<br/>
              <span className="text-white">프리미엄웹으로 넘어오실까요?</span>
            </h3>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-gray-700">
            {/* Others */}
            <div className="bg-gray-800 p-10 flex flex-col items-center text-gray-400">
              <h4 className="text-xl font-bold mb-8">일반 웹 에이전시</h4>
              <ul className="space-y-6 w-full text-center">
                <li className="flex items-center justify-center gap-3"><span className="text-red-500 text-xl">✕</span> 공장형 템플릿 디자인 (저작권 이슈)</li>
                <li className="flex items-center justify-center gap-3"><span className="text-red-500 text-xl">✕</span> 제작 후 연락 두절 (유지보수 불가)</li>
                <li className="flex items-center justify-center gap-3"><span className="text-red-500 text-xl">✕</span> 모바일 별도 비용 추가</li>
                <li className="flex items-center justify-center gap-3"><span className="text-red-500 text-xl">✕</span> 검색 최적화(SEO) 미적용</li>
              </ul>
            </div>

            {/* Premium Web */}
            <div className="bg-primary-900/50 p-10 flex flex-col items-center relative overflow-hidden border-2 border-primary-500 z-10 scale-105 shadow-2xl">
              <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">RECOMMENDED</div>
              <h4 className="text-2xl font-black text-white mb-8">프리미엄웹</h4>
              <ul className="space-y-6 w-full text-center">
                <li className="flex items-center justify-center gap-3 text-lg font-bold text-white"><span className="text-green-400 text-xl">✓</span> 100% 맞춤형 프리미엄 디자인</li>
                <li className="flex items-center justify-center gap-3 text-lg font-bold text-white"><span className="text-green-400 text-xl">✓</span> 평생 책임 유지보수 & 원본 제공</li>
                <li className="flex items-center justify-center gap-3 text-lg font-bold text-white"><span className="text-green-400 text-xl">✓</span> PC/모바일 반응형 기본 제공</li>
                <li className="flex items-center justify-center gap-3 text-lg font-bold text-white"><span className="text-green-400 text-xl">✓</span> 구글/네이버 SEO 최적화 무료</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Us - Zig Zag Layout */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20" data-aos="fade-up">
            <h2 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase mb-4">OUR STRATEGY</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              성공을 만드는 <span className="text-primary-600 relative inline-block">핵심 전략</span>
            </h3>
          </div>

          <div className="space-y-24">
            {/* Feature 1 */}
            <div className="flex flex-col md:flex-row items-center gap-12 group">
              <div className="w-full md:w-1/2" data-aos="fade-right">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100 dark:bg-gray-800">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-9xl font-black text-gray-200 dark:text-gray-700 opacity-50">01</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2" data-aos="fade-left">
                <h4 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  "예쁜" 홈페이지가 아닌<br/>
                  <span className="text-primary-600">"돈을 버는"</span> 홈페이지
                </h4>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  단순 정보 나열식의 홈페이지는 고객을 설득할 수 없습니다. 
                  철저한 타겟 분석과 DB 확보를 위한 UX/UI 설계로 
                  실질적인 매출 상승을 이끌어냅니다.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12 group">
              <div className="w-full md:w-1/2" data-aos="fade-left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100 dark:bg-gray-800">
                  <div className="absolute inset-0 bg-gradient-to-bl from-sky-900/10 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-9xl font-black text-gray-200 dark:text-gray-700 opacity-50">02</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2" data-aos="fade-right">
                <h4 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  검색되지 않는다면<br/>
                  <span className="text-sky-600">존재하지 않는 것</span>입니다
                </h4>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  만들어만 놓고 방치되는 홈페이지는 의미가 없습니다.
                  구글, 네이버 등 주요 검색엔진 상위 노출을 위한
                  완벽한 SEO(검색엔진 최적화) 세팅을 기본 제공합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process Section - Detailed 5 Steps */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase mb-4">WORK PROCESS</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">체계적인 제작 프로세스</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[ 
              { step: "01", title: "문의/상담", desc: "무료 컨설팅 및 견적 산출" },
              { step: "02", title: "기획/전략", desc: "경쟁사 분석 및 화면 설계" },
              { step: "03", title: "디자인", desc: "User Experience 최적화 UI" },
              { step: "04", title: "퍼블리싱", desc: "반응형 웹 및 SEO 구현" },
              { step: "05", title: "오픈/관리", desc: "최종 검수 및 유지보수" }
            ].map((p, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center relative group hover:-translate-y-2 transition-transform duration-300" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="text-5xl font-black text-gray-100 dark:text-gray-800 absolute top-4 right-4 group-hover:text-primary-100 dark:group-hover:text-primary-900/30 transition-colors">{p.step}</div>
                <div className="relative z-10 pt-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{p.title}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Expanded Portfolio Grid */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase mb-4">PORTFOLIO</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">최근 프로젝트</h3>
            </div>
            <Link to="/portfolio" className="hidden md:inline-block px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">전체보기</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item, idx) => (
              <div key={idx} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-gray-200 dark:bg-gray-800 cursor-pointer" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="absolute inset-0 bg-gray-300 dark:bg-gray-700 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <span className="text-gray-500 dark:text-gray-400">Project {item} Image</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary-400 text-xs font-bold uppercase mb-2">Corporate</span>
                  <h4 className="text-white text-xl font-bold">프로젝트 타이틀 {item}</h4>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
             <Link to="/portfolio" className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-full w-full block hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">전체 포트폴리오 보기</Link>
          </div>
        </div>
      </section>

      {/* 7. Reviews Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase mb-4">TESTIMONIALS</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">고객의 성장이 증명합니다</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { company: "스타트업 A사", content: "홈페이지 리뉴얼 후 문의량이 3배 이상 늘었습니다. 디자인도 만족스럽지만 마케팅 관점에서 기획해주신 게 신의 한 수 였네요.", name: "김민준 대표" },
              { company: "법무법인 B", content: "전문적인 이미지가 필요해서 의뢰했습니다. 모바일에서도 깔끔하게 보이고, SEO 덕분에 검색 노출도 잘 되고 있습니다.", name: "최서연 변호사" },
              { company: "제조 기업 C", content: "일반 찍어내기식 업체랑은 확실히 다릅니다. 우리 회사의 강점을 정확히 파악하고 디자인으로 표현해주셨습니다.", name: "박준호 이사" }
            ].map((review, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="flex text-yellow-400 mb-4">★★★★★</div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">"{review.content}"</p>
                <div className="flex items-center gap-3 border-t border-gray-100 dark:border-gray-800 pt-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-sm">{review.name}</div>
                    <div className="text-gray-500 text-xs">{review.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Tech Stack */}
      <section className="py-16 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400 text-sm font-bold tracking-widest mb-8">POWERED BY PREMIUM TECH STACK</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Vite'].map((tech, idx) => (
                    <span key={idx} className="text-xl md:text-2xl font-black text-gray-800 dark:text-gray-200">{tech}</span>
                ))}
            </div>
        </div>
      </section>

      {/* 9. Guarantee Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div data-aos="fade-up">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                불안감은 <span className="text-red-500">ZERO</span>,<br/>
                신뢰는 <span className="text-primary-600">100%</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-10">
                고객님이 짊어질 리스크, 프리미엄웹이 책임지겠습니다.<br/>
                오직 결과물로만 이야기합니다.
              </p>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-lg hover:opacity-90 transition-all text-lg">
                지금 리스크 없이 시작하기
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                   <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">100% 환불 보장</h4>
                <p className="text-gray-500 dark:text-gray-400">디자인 시안 불만족 시<br/>조건 없이 즉시 환불</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                   <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">소스코드 원본 제공</h4>
                <p className="text-gray-500 dark:text-gray-400">평생 소유 가능한<br/>100% 원본 소스 제공</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-primary-600 dark:text-primary-400 font-bold tracking-widest uppercase mb-4">FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">자주 묻는 질문</h3>
          </div>
          <div className="space-y-4">
            {[
                { q: "제작 기간은 얼마나 걸리나요?", a: "일반적으로 2~4주 정도 소요됩니다. 프로젝트의 규모와 기능에 따라 차이가 있을 수 있으며, 계약 시 상세 일정을 안내해 드립니다." },
                { q: "유지보수는 어떻게 진행되나요?", a: "기본적인 텍스트/이미지 수정은 평생 무료로 지원해 드립니다. 기능 추가나 대규모 리뉴얼의 경우 별도 견적이 발생할 수 있습니다." },
                { q: "모바일 반응형도 포함인가요?", a: "네, 모든 홈페이지는 PC, 태블릿, 모바일에 최적화된 반응형 웹으로 제작됩니다. 별도의 비용은 발생하지 않습니다." },
                { q: "결제 방식은 어떻게 되나요?", a: "계약금 50%, 잔금 50% 분할 납부 방식을 기본으로 하고 있습니다. 카드 결제 및 세금계산서 발행 모두 가능합니다." }
            ].map((faq, idx) => (
                <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden" data-aos="fade-up" data-aos-delay={idx * 50}>
                    <button 
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex justify-between items-center p-6 bg-gray-50 dark:bg-gray-800 text-left hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                    >
                        <span className="font-bold text-lg text-gray-900 dark:text-white">Q. {faq.q}</span>
                        <span className={`transform transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`}>▼</span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-40' : 'max-h-0'}`}>
                        <div className="p-6 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700">
                            {faq.a}
                        </div>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA Section */}
      <section className="py-24 bg-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            고민하는 순간에도 <br className="md:hidden" />
            경쟁사는 앞서갑니다
          </h2>
          <p className="text-primary-200 text-lg mb-10 max-w-2xl mx-auto">
            {monthString} 프로젝트는 단 2자리 남았습니다.<br/>
            지금 바로 신청하고 비즈니스의 격을 높이세요.
          </p>
          <Link to="/contact" className="inline-block px-12 py-5 bg-white text-primary-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105 text-lg">
            무료 견적 문의하기
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
