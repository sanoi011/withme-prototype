"use client";

import React from "react";

type FooterModalType =
  | null
  | "privacy"
  | "company"
  | "terms"
  | "ads"
  | "cs"
  | "notice";

export default function HomePage() {
  const [showPrototypePopup, setShowPrototypePopup] = React.useState(false);
  const [footerModal, setFooterModal] = React.useState<FooterModalType>(null);
  const [heroIndex, setHeroIndex] = React.useState(0);

  // 최초 접속시 프로토타입 안내 팝업 (하루 동안 보지 않기)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("withme_prototype_popup_until");
    const now = Date.now();
    if (!stored || Number(stored) < now) {
      setShowPrototypePopup(true);
    }
  }, []);

  const closePopupForToday = () => {
    const until = Date.now() + 24 * 60 * 60 * 1000; // 24시간
    if (typeof window !== "undefined") {
      localStorage.setItem("withme_prototype_popup_until", String(until));
    }
    setShowPrototypePopup(false);
  };

  const closePopupOnce = () => {
    setShowPrototypePopup(false);
  };

  // 메인 상단 트렌드 슬라이더 자동 전환
  React.useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000); // 2초마다 전환
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* HEADER */}
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* 로고: 어디서든 클릭하면 메인으로 */}
            <a href="/" className="flex items-center gap-1 shrink-0">
              <span className="text-2xl leading-none text-orange-500 align-middle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current"
                  aria-hidden="true"
                >
                  <path d="M6.5 4C5.1 4 4 5.1 4 6.5v2.2c0 .7.3 1.4.8 1.9L6 12v2.5C6 17.5 8.2 20 11 20h2c2.8 0 5-2.5 5-5.5V12l1.2-1.4c.5-.5.8-1.2.8-1.9V6.5C20 5.1 18.9 4 17.5 4c-.9 0-1.8.5-2.3 1.3L14 7h-4L8.8 5.3C8.3 4.5 7.4 4 6.5 4z" />
                  <circle cx="10" cy="11" r="1" />
                  <circle cx="15" cy="11" r="1" />
                  <path d="M12.5 13.5c-.8 0-1.5.4-1.9 1.1-.2.3 0 .7.4.7h3c.4 0 .6-.4.4-.7-.4-.7-1.1-1.1-1.9-1.1z" />
                </svg>
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-orange-600">
                WITH
              </span>
              <span className="text-2xl font-semibold tracking-tight text-gray-900 -ml-1">
                ME
              </span>
            </a>

            {/* 상단 내비게이션 */}
            <nav className="hidden md:flex gap-4 text-sm text-gray-600 shrink-0">
              <a href="#home" className="hover:text-orange-600">
                홈
              </a>
              <a href="/ai-interior" className="hover:text-orange-600">
                AI 인테리어 추천
              </a>
              <a href="/contract" className="hover:text-orange-600">
                계약서 작성
              </a>
            </nav>

            {/* 상단 검색창 (사이트 기능 검색) */}
            <div className="hidden md:flex flex-1 max-w-xs ml-2">
              <div className="relative w-full">
                <input
                  type="search"
                  className="w-full rounded-full border px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/60"
                  placeholder="예: 계약서 작성, 공사내역서, 표준계약서…"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                  ⌕
                </span>
              </div>
            </div>
          </div>

          {/* 우측 버튼 영역 */}
          <div className="flex items-center gap-2 text-sm shrink-0">
            <button className="hidden md:inline-block px-3 py-1.5 rounded-full border">
              로그인
            </button>
            <button
              className="hidden md:inline-block px-3 py-1.5 rounded-full border"
              onClick={() =>
                document
                  .getElementById("signup")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              회원가입
            </button>
            <a
              href="/settings"
              className="px-3 md:px-4 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-xs md:text-sm"
            >
              알림설정
            </a>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main
        id="home"
        className="flex-1 max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 space-y-12"
      >
        {/* HERO – 오늘의집 느낌 트렌드 + 이벤트 */}
        <section className="grid md:grid-cols-[3fr,2fr] gap-6 items-stretch">
          {/* 왼쪽: 인테리어 트렌드 슬라이더 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-4 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs rounded-full bg-orange-50 text-orange-700 px-2 py-0.5">
                  오늘의 인테리어 트렌드
                </span>
                <span className="text-[11px] text-gray-400">
                  프로토타입 데모 화면
                </span>
              </div>
              <div className="flex gap-1">
                {HERO_SLIDES.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2 h-2 rounded-full ${
                      heroIndex === idx ? "bg-orange-500" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="relative flex-1">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.title}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    heroIndex === idx ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="h-56 md:h-72 bg-gray-200 relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
                    <div className="absolute inset-0 flex items-end p-4 md:p-6">
                      <div>
                        <h2 className="text-white text-xl md:text-2xl font-bold drop-shadow">
                          {slide.title}
                        </h2>
                        <p className="mt-1 text-xs md:text-sm text-gray-100 drop-shadow">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 text-xs md:text-sm text-gray-600 border-t bg-white">
                    {slide.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 오른쪽: 이벤트/서비스 카드 */}
          <div className="space-y-3">
            <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2">
              <p className="text-xs font-medium text-gray-500">
                인테리어 전자계약, WITHME
              </p>
              <p className="text-lg font-bold text-gray-900">
                견적만 주고받지 말고, <span className="text-orange-600">계약</span>까지
                확실하게.
              </p>
              <p className="text-xs text-gray-600 mt-1">
                공정거래위원회 표준 인테리어 계약서를 기반으로 공사내역·공정표까지
                한 번에 관리하는 전자계약 서비스입니다.
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-gray-500">
                <span className="px-2 py-1 rounded-full bg-gray-100">
                  표준계약서 전문 제공
                </span>
                <span className="px-2 py-1 rounded-full bg-gray-100">
                  공사내역·공사원가 연동
                </span>
                <span className="px-2 py-1 rounded-full bg-gray-100">
                  공정표·서명 이력 관리
                </span>
              </div>
              <div className="mt-3 flex gap-2">
                <a
                  href="/contract"
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-orange-600 text-white text-sm py-2"
                >
                  계약서 작성 시작하기
                </a>
                
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-4 space-y-2">
              <p className="text-xs font-medium text-gray-500">
                프로토타입 이벤트
              </p>
              <p className="text-sm font-semibold">
                지금은 <span className="text-orange-600">서비스 이용료 무료</span>로
                전자계약 기능을 사용해보실 수 있어요.
              </p>
              <p className="text-xs text-gray-600">
                예비창업패키지·실사용자 인터뷰를 위해 실제 계약 플로우 화면을
                제공하고 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* 오늘의 인테리어 & 분쟁 사례 피드 */}
        <section id="feed" className="space-y-4">
          <h2 className="text-lg font-bold">오늘의 인테리어 & 분쟁 사례</h2>
          <p className="text-xs md:text-sm text-gray-600">
            실제 인테리어 공사 사진, 분쟁 사례 기사, 공종별 전문업체 광고 배너를
            한눈에 볼 수 있는 공간입니다.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="aspect-video bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                인테리어 공사 사진 영역 (샘플 이미지)
              </div>
              <div className="p-3 space-y-1">
                <span className="inline-flex px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[11px] font-medium">
                  거실 리모델링
                </span>
                <p className="text-sm font-semibold mt-1">
                  24평 아파트 화이트톤 거실 시공 사례
                </p>
                <p className="text-xs text-gray-500">
                  바닥 타일, 간접조명, 벽면 도장까지 포함된 실제 시공 사진입니다.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="aspect-video bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                인테리어 분쟁 기사 썸네일 영역
              </div>
              <div className="p-3 space-y-1">
                <span className="inline-flex px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[11px] font-medium">
                  분쟁 사례
                </span>
                <p className="text-sm font-semibold mt-1">
                  추가공사 비용 갈등으로 계약 해지된 사례
                </p>
                <p className="text-xs text-gray-500">
                  공사 내역이 계약서에 명확히 기재되지 않아 발생한 분쟁 사례를
                  WITHME 기준으로 다시 정리합니다.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="aspect-video bg-orange-100 flex items-center justify-center text-xs text-orange-700 font-medium">
                공종별 전문업체 프로모션 배너 영역
              </div>
              <div className="p-3 space-y-1">
                <span className="inline-flex px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[11px] font-medium">
                  전문업체 광고
                </span>
                <p className="text-sm font-semibold mt-1">
                  타일·도장·전기 등 공종별 인증 전문업체 소개
                </p>
                <p className="text-xs text-gray-500">
                  WITHME 전자계약을 사용하는 공종별 전문업체를 배너 형식으로
                  노출합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 카테고리 아이콘 그리드 */}
        <section id="browse" className="space-y-4">
          <h2 className="text-lg font-bold">
            어떤 인테리어를 계획하고 계세요?
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3 text-xs md:text-[13px]">
            {CATEGORY_ITEMS.map((item) => (
              <button
                key={item.label}
                className="group flex flex-col items-center gap-1 rounded-2xl bg-white py-3 shadow-sm hover:shadow-md transition"
              >
                <span className="text-xl group-hover:scale-105 transition-transform">
                  {item.icon}
                </span>
                <span className="text-gray-700 group-hover:text-orange-600 transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 회원가입 섹션 – 간단 요약 버전 유지 (심사용) */}
        <section id="signup" className="mt-12">
          <h2 className="text-2xl font-bold">WITHME 회원가입</h2>
          <p className="text-sm text-gray-600 mt-1">
            인테리어 업체와 고객 모두 무료로 회원가입할 수 있으며, 이메일과
            휴대전화 인증을 통해 안전하게 계정을 보호합니다.
          </p>
          <div className="mt-6 bg-white border rounded-xl p-5 shadow-sm grid md:grid-cols-2 gap-6 text-xs md:text-sm">
            <div className="space-y-3">
              <p className="font-medium text-gray-800">기본 정보</p>
              <div className="flex gap-3">
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="userType"
                    defaultChecked
                    className="border-gray-300"
                  />
                  <span>인테리어 업체</span>
                </label>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="radio"
                    name="userType"
                    className="border-gray-300"
                  />
                  <span>고객(발주자)</span>
                </label>
              </div>
              <label className="block">
                <span className="text-gray-600 text-xs">이름 / 상호</span>
                <input
                  className="mt-1 border rounded px-2 py-1 w-full"
                  placeholder="예: WITHME 인테리어 또는 홍길동"
                />
              </label>

              <label className="block">
                <span className="text-gray-600 text-xs">이메일</span>
                <div className="mt-1 flex gap-2">
                  <input
                    className="border rounded px-2 py-1 w-full"
                    placeholder="you@example.com"
                  />
                  <button className="px-3 py-1 rounded-md bg-gray-900 text-white text-[11px]">
                    인증코드 발송
                  </button>
                </div>
                <input
                  className="mt-2 border rounded px-2 py-1 w-full"
                  placeholder="이메일로 받은 인증코드를 입력하세요"
                />
              </label>
            </div>

            <div className="space-y-3">
              <p className="font-medium text-gray-800">
                로그인 정보 및 약관 동의
              </p>
              <label className="block">
                <span className="text-gray-600 text-xs">
                  아이디(이메일 또는 별칭)
                </span>
                <input
                  className="mt-1 border rounded px-2 py-1 w-full"
                  placeholder="로그인에 사용할 아이디"
                />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">비밀번호</span>
                <input
                  type="password"
                  className="mt-1 border rounded px-2 py-1 w-full"
                  placeholder="영문, 숫자, 특수문자 포함 8자 이상"
                />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">비밀번호 확인</span>
                <input
                  type="password"
                  className="mt-1 border rounded px-2 py-1 w-full"
                  placeholder="비밀번호를 다시 입력"
                />
              </label>

              <div className="space-y-1 mt-2">
                <label className="flex items-start gap-2 text-[11px] text-gray-600">
                  <input type="checkbox" className="mt-0.5" />
                  <span>이용약관 및 개인정보 처리방침에 동의합니다. (필수)</span>
                </label>
                <label className="flex items-start gap-2 text-[11px] text-gray-600">
                  <input type="checkbox" className="mt-0.5" />
                  <span>
                    계약 진행 알림(이메일·문자) 수신에 동의합니다. (선택)
                  </span>
                </label>
              </div>

              <button className="mt-4 w-full py-2 rounded-md bg-orange-600 text-white text-sm font-medium">
                회원가입 완료
              </button>
            </div>
          </div>
        </section>

        {/* 결제 · 요금제 – 계약 1건당 1만원 소개글 */}
        <section id="pricing" className="mt-12 mb-10">
          <h2 className="text-2xl font-bold">결제 · 요금제</h2>
          <p className="text-sm text-gray-600 mt-1">
            정식 서비스에서는 <span className="font-semibold">계약 1건당 10,000원</span>
            으로 WITHME 전자계약 기능을 이용할 수 있습니다. (테스트 기간 중에는
            무료)
          </p>
          <div className="mt-6 max-w-md bg-white p-5 rounded-lg border shadow-sm text-sm text-gray-700 space-y-2">
            <p>· 전자계약 1건당 후불 정액제 10,000원 (공급가 기준)</p>
            <p>· 계약서 작성, 공사내역 연동, 공정표, 전자서명, PDF 보관까지 포함</p>
            <p>· 인테리어 업체 / 발주자 양측 모두 계정에서 계약서 열람 가능</p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 text-xs md:text-sm text-gray-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setFooterModal("privacy")}>
              개인정보처리방침
            </button>
            <button onClick={() => setFooterModal("company")}>회사소개</button>
            <button onClick={() => setFooterModal("terms")}>이용약관</button>
            <button onClick={() => setFooterModal("ads")}>제휴·광고문의</button>
            <button onClick={() => setFooterModal("cs")}>고객센터</button>
            <button onClick={() => setFooterModal("notice")}>공지사항</button>
            <a href="/admin" className="font-semibold text-gray-700">
              관리자 페이지
            </a>
          </div>
          <div>© {new Date().getFullYear()} WITHME. All rights reserved.</div>
        </div>
      </footer>

      {/* 프로토타입 안내 팝업 */}
      {showPrototypePopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-5">
            <h2 className="text-lg font-bold mb-2">WITHME 프로토타입 안내</h2>
            <p className="text-sm text-gray-700 mb-3">
              지금 보시는 화면은 실제 서비스를 준비하기 위한{" "}
              <span className="font-semibold text-orange-600">프로토타입</span>
              입니다.
              <br />
              계약서 작성, 공사내역, 공정표, 관리자 통계 등은 심사용·사용자 인터뷰용
              데모 기능으로 동작합니다.
            </p>
            <ul className="text-xs text-gray-600 list-disc list-inside mb-4 space-y-1">
              <li>실제 결제는 발생하지 않습니다. (테스트 기간 무료)</li>
              <li>입력된 데이터는 예시로만 사용됩니다.</li>
            </ul>
            <div className="flex justify-between items-center gap-2 text-xs">
              <button
                onClick={closePopupForToday}
                className="px-3 py-1 rounded-md border border-gray-300"
              >
                오늘 하루 이 팝업 보지 않기
              </button>
              <button
                onClick={closePopupOnce}
                className="px-3 py-1 rounded-md bg-orange-600 text-white"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 푸터 모달 팝업 */}
      {footerModal && (
        <FooterModal type={footerModal} onClose={() => setFooterModal(null)} />
      )}
    </div>
  );
}

const HERO_SLIDES = [
  {
    title: "화이트톤 거실 + 간접조명",
    description: "24평 아파트, 천장 간접조명 + 광폭 타일",
    detail:
      "거실·주방·복도까지 톤을 맞춘 실제 시공 사례를 기반으로, 공사내역과 공사금액을 WITHME 전자계약으로 관리하는 데모입니다.",
  },
  {
    title: "원목 느낌 주방 & 다이닝",
    description: "우드 + 화이트 조합, 상부장 최소화",
    detail:
      "상판·타일·조명·가구까지 항목별로 공사내역에 기록하고, 변경 이력을 남길 수 있도록 설계되어 있습니다.",
  },
  {
    title: "모던 욕실 리모델링",
    description: "大타일 + 선반 일체형 수납",
    detail:
      "타일 규격·위생도기 브랜드·유리 파티션 등 세부 항목을 공사내역서와 공사원가계산서에 동시에 반영할 수 있습니다.",
  },
];

const CATEGORY_ITEMS = [
  { icon: "🛋️", label: "거실 리모델링" },
  { icon: "🍳", label: "주방 공사" },
  { icon: "🚿", label: "욕실 리모델링" },
  { icon: "🛏️", label: "침실 인테리어" },
  { icon: "🎨", label: "도장·도배" },
  { icon: "🧱", label: "타일·바닥" },
  { icon: "💡", label: "조명 교체" },
  { icon: "🏢", label: "상가 인테리어" },
];

function FooterModal({
  type,
  onClose,
}: {
  type: FooterModalType;
  onClose: () => void;
}) {
  const titleMap: Record<Exclude<FooterModalType, null>, string> = {
    privacy: "개인정보처리방침 (프로토타입 안내)",
    company: "회사소개 (예비창업 단계)",
    terms: "이용약관 (초안)",
    ads: "제휴 및 광고문의",
    cs: "고객센터 안내",
    notice: "공지사항",
  };

  const body = (() => {
    switch (type) {
      case "privacy":
        return (
          <>
            <p className="mb-2">
              현재 WITHME 서비스는{" "}
              <span className="font-semibold">시범 운영·프로토타입 단계</span>
              로, 실제 개인정보 수집/저장을 위한 서버가 연결되어 있지 않습니다.
            </p>
            <p className="mb-1 text-sm">
              · 데모 화면에서 입력되는 정보는 브라우저 화면 예시용이며, 별도 DB에
              저장되지 않습니다.
            </p>
            <p className="mb-1 text-sm">
              · 정식 서비스 오픈 시, 관련 법령(개인정보보호법 등)에 따른
              개인정보처리방침을 별도로 고지하고 동의를 받습니다.
            </p>
          </>
        );
      case "company":
        return (
          <>
            <p className="mb-2">
              WITHME는 인테리어 공사 현장에서의{" "}
              <span className="font-semibold">분쟁 예방과 계약 투명성</span>을 위해
              기획된 전자계약 서비스입니다.
            </p>
            <p className="mb-1 text-sm">
              · 인테리어 공사 현장 실무 경험을 바탕으로 설계되었습니다.
            </p>
            <p className="mb-1 text-sm">
              · 예비창업패키지 및 각종 스타트업 지원 사업을 통해 고도화를 준비하고
              있습니다.
            </p>
          </>
        );
      case "terms":
        return (
          <>
            <p className="mb-2">
              본 약관은 WITHME 프로토타입을 사용하는 과정에서 적용되는{" "}
              <span className="font-semibold">임시 이용약관 초안</span>입니다.
            </p>
            <p className="mb-1 text-sm">
              · 현재 프로토타입에서는 유료 결제가 발생하지 않습니다.
            </p>
            <p className="mb-1 text-sm">
              · 입력된 모든 계약 내용은 데모·테스트용으로만 사용됩니다.
            </p>
          </>
        );
      case "ads":
        return (
          <>
            <p className="mb-2">
              인테리어 턴키·전문 공종 업체, 자재업체 등의{" "}
              <span className="font-semibold">배너·리스트 광고</span>를 준비하고
              있습니다.
            </p>
            <p className="mb-1 text-sm">
              · 프로토타입 기간에는 광고 제휴 비용 없이 테스트 참여가 가능합니다.
            </p>
            <p className="mb-1 text-sm">
              · 제휴 상담을 원하시면 admin@withme.app (예시)로 연락 부탁드립니다.
            </p>
          </>
        );
      case "cs":
        return (
          <>
            <p className="mb-2">
              아직 정식 고객센터 시스템은 구축 전이며,{" "}
              <span className="font-semibold">창업 준비 단계</span>에서 직접
              피드백을 받고 있습니다.
            </p>
            <p className="mb-1 text-sm">
              · 사용 중 불편사항/개선 아이디어는 추후 설문조사 팝업 또는 이메일로
              수집할 예정입니다.
            </p>
          </>
        );
      case "notice":
        return (
          <>
            <p className="mb-2">
              서비스 업데이트, 테스트 일정, 공지사항 등은 이 영역에서 안내될
              예정입니다.
            </p>
            <p className="mb-1 text-sm">
              · 예비창업패키지 선정 이후, 정식 버전 로드맵을 공지할 계획입니다.
            </p>
          </>
        );
      default:
        return null;
    }
  })();

  if (!type) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold">{titleMap[type]}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ×
          </button>
        </div>
        <div className="text-xs md:text-sm text-gray-700 space-y-1 max-h-72 overflow-y-auto">
          {body}
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs rounded-md bg-orange-600 text-white"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
