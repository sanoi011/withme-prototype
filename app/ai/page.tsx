"use client";

import React from "react";

type Company = {
  name: string;
  tag: string;
  desc: string;
};

type CompanyGroup = {
  title: string;
  companies: Company[];
};

const groups: CompanyGroup[] = [
  {
    title: "인테리어 턴키 업체",
    companies: [
      { name: "아울디자인", tag: "원스톱 턴키", desc: "전국 아파트·주택 전문" },
      { name: "코너스톤", tag: "브랜딩+시공", desc: "상가·오피스 특화" },
      { name: "위드하우스", tag: "패밀리 하우스", desc: "구축 아파트 리모델링" },
      { name: "어반라이트", tag: "카페·상가", desc: "SNS 감성 인테리어" },
      { name: "디어홈", tag: "부분 리모델링", desc: "욕실/주방 전문" },
    ],
  },
  {
    title: "타일·마감재 자재업체",
    companies: [
      { name: "세라믹플러스", tag: "포세린 타일", desc: "300x600 / 600x600" },
      { name: "K-마감재", tag: "도어·걸레받이", desc: "국산 마감재 전문" },
      { name: "스타일바닥", tag: "마루·데크", desc: "강마루·원목마루" },
      { name: "라이트월", tag: "웨인스코팅", desc: "벽면 포인트 몰딩" },
      { name: "바스룸하우스", tag: "욕실 자재", desc: "도기·수전·부속" },
    ],
  },
  {
    title: "전문 시공업체",
    companies: [
      { name: "OK전기", tag: "전기", desc: "조명·배선 공사" },
      { name: "클린페인트", tag: "도장·도배", desc: "친환경 도장재" },
      { name: "퍼펙트타일", tag: "타일", desc: "욕실·테라스 타일" },
      { name: "골드방수", tag: "방수", desc: "옥상·욕실 방수" },
      { name: "굿윈도우", tag: "창호", desc: "샷시·단열창" },
    ],
  },
];

export default function AiInteriorPage() {
  const [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState<Company | null>(null);
  const [showAdForm, setShowAdForm] = React.useState(false);
  const [showFreePopup, setShowFreePopup] = React.useState(false);

  const filteredGroups = groups.map((g) => ({
    ...g,
    companies: g.companies.filter((c) =>
      (c.name + c.tag + c.desc)
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    ),
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-1">
            <span className="text-xl font-extrabold text-orange-600">WITH</span>
            <span className="text-xl font-semibold text-gray-900 -ml-1">ME</span>
          </a>
          <span className="text-sm text-gray-500">AI 인테리어 추천</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* 상단 검색창 */}
        <section className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
          <h1 className="text-lg font-semibold">AI 인테리어 추천</h1>
          <p className="text-xs text-gray-600">
            원하는 인테리어 스타일, 평수, 예산, 공종 등을 검색해 보세요. 추후
            AI 추천 알고리즘과 연동하여 자동으로 업체·자재를 제안할 예정입니다.
          </p>
          <input
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
            placeholder="예: 화이트톤 24평 아파트, 카페 인테리어, 포세린 타일 욕실"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        {/* 공종별 업체 배너 */}
        {filteredGroups.map((group) => (
          <section
            key={group.title}
            className="bg-white border rounded-xl p-4 shadow-sm space-y-3"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-sm md:text-base font-semibold">
                {group.title}
              </h2>
              <span className="text-[11px] text-gray-500">
                한 줄에 최대 5개 업체 표시
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
              {group.companies.length === 0 && (
                <p className="col-span-full text-[11px] text-gray-400">
                  검색 조건에 맞는 업체가 없습니다.
                </p>
              )}
              {group.companies.map((c) => (
                <button
                  key={c.name}
                  className="border rounded-lg bg-gray-50 hover:bg-orange-50 hover:border-orange-300 transition p-2 text-left space-y-1"
                  onClick={() => setSelected(c)}
                >
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="inline-flex px-2 py-0.5 rounded-full bg-white border text-[10px] text-orange-700">
                    {c.tag}
                  </p>
                  <p className="text-[11px] text-gray-600 line-clamp-2">
                    {c.desc}
                  </p>
                </button>
              ))}
            </div>
          </section>
        ))}

        {/* 하단 광고 제휴 신청 버튼 */}
        <section className="py-4">
          <button
            className="w-full md:w-auto px-5 py-2 rounded-full bg-orange-600 text-white text-sm font-semibold"
            onClick={() => setShowAdForm(true)}
          >
            광고·제휴 신청하기
          </button>
        </section>
      </main>

      {/* 업체 상세 팝업 */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-xl max-w-md w-full mx-4 p-4 space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">{selected.name}</h3>
              <button
                className="text-xs text-gray-500"
                onClick={() => setSelected(null)}
              >
                닫기
              </button>
            </div>
            <p className="inline-flex px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[11px]">
              {selected.tag}
            </p>
            <p className="text-xs text-gray-700">{selected.desc}</p>
            <p className="text-[11px] text-gray-500 mt-2">
              * 실제 서비스에서는 시공 사진, 포트폴리오, 리뷰, 면허·사업자 정보 등을
              이 영역에서 상세히 보여줄 예정입니다.
            </p>
          </div>
        </div>
      )}

      {/* 광고 제휴 신청 팝업 */}
      {showAdForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
          <div className="bg-white rounded-xl max-w-md w-full mx-4 p-4 space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">광고·제휴 신청</h3>
              <button
                className="text-xs text-gray-500"
                onClick={() => setShowAdForm(false)}
              >
                닫기
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <label className="block">
                <span className="text-gray-600 text-xs">업체명</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">사업자등록번호</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">대표자</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">주 업종</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">면허 / 자격</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">연락처 / 이메일</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">비고 / 메모</span>
                <textarea className="mt-1 border rounded px-2 py-1 w-full h-16" />
              </label>
            </div>
            <button
              className="mt-2 w-full py-2 rounded-md bg-orange-600 text-white text-sm"
              onClick={() => {
                setShowAdForm(false);
                setShowFreePopup(true);
              }}
            >
              등록 신청
            </button>
          </div>
        </div>
      )}

      {/* 광고 제휴 비용 안내 팝업 */}
      {showFreePopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-sm w-full mx-4 p-4 space-y-3 text-sm">
            <h3 className="font-bold">광고·제휴 비용 안내</h3>
            <p className="text-xs text-gray-700">
              현재 WITHME는 프로토타입 테스트 기간으로,{" "}
              <span className="font-semibold text-orange-700">
                광고·제휴 비용이 무료
              </span>
              입니다.
            </p>
            <p className="text-[11px] text-gray-500">
              실제 유료 과금 정책은 정식 서비스 오픈 시 별도로 안내드릴 예정이며,
              사전 제휴 신청 업체에는 우선권 및 할인 혜택이 제공될 수 있습니다.
            </p>
            <button
              className="mt-2 w-full py-2 rounded-md bg-gray-900 text-white text-sm"
              onClick={() => setShowFreePopup(false)}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
