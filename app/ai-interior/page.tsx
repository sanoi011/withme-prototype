"use client";

import React from "react";

type Company = {
  name: string;
  category: string;
  desc: string;
};

const COMPANIES: Company[] = [
  {
    name: "아울디자인",
    category: "인테리어 턴키",
    desc: "원룸부터 대형 상가까지 턴키 시공을 진행하는 인테리어 전문 업체 (예시 데이터).",
  },
  {
    name: "코너스톤",
    category: "인테리어 턴키",
    desc: "주거·상업 공간 풀 리모델링 전문 (예시).",
  },
  {
    name: "화이트타일",
    category: "타일 자재",
    desc: "욕실·주방 타일 전문 자재업체 (예시).",
  },
  {
    name: "빛나는조명",
    category: "조명",
    desc: "인테리어 조명 설계 및 시공 (예시).",
  },
  {
    name: "안전전기",
    category: "전기공사",
    desc: "전기 배선 및 조명공사 전문 (예시).",
  },
];

export default function AiInteriorPage() {
  const [search, setSearch] = React.useState("");
  const [activeCompany, setActiveCompany] = React.useState<Company | null>(
    null
  );
  const [showAdForm, setShowAdForm] = React.useState(false);
  const [showAdFreeInfo, setShowAdFreeInfo] = React.useState(false);

  const filtered = COMPANIES.filter(
    (c) =>
      c.name.includes(search) ||
      c.category.includes(search) ||
      c.desc.includes(search)
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER */}
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-1">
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
          <span className="text-xs text-gray-500">
            AI 인테리어 추천 · 업체 배너 데모
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">AI 인테리어 추천</h1>
        <p className="text-xs md:text-sm text-gray-600 mb-4">
          실제 서비스에서는 고객의 취향·평형·예산을 기반으로 인테리어 턴키·공종별
          전문업체를 AI가 추천하는 화면이 들어갈 자리입니다.
          <br />
          현재는 <span className="font-semibold">배너 구조 및 제휴 신청 플로우</span>
          를 보여주는 프로토타입입니다.
        </p>

        {/* 상단 검색창 */}
        <div className="bg-white border rounded-xl p-4 shadow-sm mb-2">
          <p className="text-xs font-medium text-gray-700 mb-2">
            업체/카테고리 검색
          </p>
          <input
            type="search"
            className="w-full border rounded-lg px-3 py-2 text-xs md:text-sm"
            placeholder='예: "턴키", "타일", "아울디자인"'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="mt-1 text-[11px] text-gray-500">
            * 실제 AI 추천 로직 대신 단순 텍스트 검색으로 데모합니다.
          </p>
        </div>

        {/* 배너 리스트 */}
        <section className="space-y-2">
          <h2 className="text-sm font-semibold">공종별 추천 업체 배너</h2>
          <p className="text-xs text-gray-600 mb-2">
            한 줄에 최대 5개 업체까지 노출되며, 클릭 시 업체 소개 팝업이 열립니다.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {filtered.map((c) => (
              <button
                key={c.name}
                onClick={() => setActiveCompany(c)}
                className="bg-white border rounded-xl shadow-sm px-3 py-3 text-left hover:border-orange-400 hover:shadow-md transition"
              >
                <p className="text-[11px] text-orange-600 font-semibold mb-1">
                  {c.category}
                </p>
                <p className="text-sm font-bold text-gray-900 truncate">
                  {c.name}
                </p>
                <p className="mt-1 text-[11px] text-gray-500 line-clamp-3">
                  {c.desc}
                </p>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="text-xs text-gray-500 col-span-full">
                검색 결과가 없습니다. 다른 키워드로 시도해보세요.
              </p>
            )}
          </div>
        </section>

        {/* 제휴·광고 신청 */}
        <section className="mt-6">
          <div className="bg-white border rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                인테리어 업체·자재업체 광고/제휴 신청
              </p>
              <p className="text-xs text-gray-600">
                공사 계약을 WITHME 전자계약과 연동하고 싶은 업체라면, 프로토타입
                기간 동안 무료로 배너 노출 테스트에 참여하실 수 있습니다.
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-2 md:items-center">
              <button
                onClick={() => setShowAdFreeInfo(true)}
                className="px-3 py-1.5 rounded-md border text-xs"
              >
                비용 안내 (프로토타입 무료)
              </button>
              <button
                onClick={() => setShowAdForm(true)}
                className="px-4 py-1.5 rounded-md bg-orange-600 text-white text-sm"
              >
                광고·제휴 신청
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 업체 소개 팝업 */}
      {activeCompany && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-5">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold">{activeCompany.name}</h2>
              <button
                onClick={() => setActiveCompany(null)}
                className="text-gray-400 hover:text-gray-600 text-lg"
              >
                ×
              </button>
            </div>
            <p className="text-xs text-orange-600 mb-1">
              카테고리: {activeCompany.category}
            </p>
            <p className="text-xs md:text-sm text-gray-700 mb-3">
              {activeCompany.desc}
            </p>
            <p className="text-[11px] text-gray-500">
              * 실제 서비스에서는 업체 포트폴리오, 시공 사진, 후기, 연락처 등이 이
              페이지에서 제공될 예정입니다.
            </p>
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => setActiveCompany(null)}
                className="px-3 py-1 text-xs rounded-md bg-orange-600 text-white"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 광고·제휴 신청 팝업 */}
      {showAdForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-5">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold">광고·제휴 신청</h2>
              <button
                onClick={() => setShowAdForm(false)}
                className="text-gray-400 hover:text-gray-600 text-lg"
              >
                ×
              </button>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              아래 정보를 입력해주시면, 프로토타입 기간 동안 무료로 배너 노출
              테스트에 참여하실 수 있습니다. (실제 접수 기능은 아직 연동 전)
            </p>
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
                <span className="text-gray-600 text-xs">대표자명</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">주업종 / 면허</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
              <label className="block">
                <span className="text-gray-600 text-xs">연락처 / 이메일</span>
                <input className="mt-1 border rounded px-2 py-1 w-full" />
              </label>
            </div>
            <p className="mt-2 text-[11px] text-gray-500">
              * 실제 서비스에서는 신청 내용이 관리자 페이지로 전달되어 심사 후
              노출됩니다.
            </p>
            <div className="mt-3 flex justify-end gap-2 text-xs">
              <button
                onClick={() => setShowAdForm(false)}
                className="px-3 py-1 rounded-md border"
              >
                취소
              </button>
              <button
                onClick={() => setShowAdForm(false)}
                className="px-3 py-1 rounded-md bg-orange-600 text-white"
              >
                신청 (데모)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 광고비 무료 안내 팝업 */}
      {showAdFreeInfo && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-5">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold">광고·제휴 비용 안내</h2>
              <button
                onClick={() => setShowAdFreeInfo(false)}
                className="text-gray-400 hover:text-gray-600 text-lg"
              >
                ×
              </button>
            </div>
            <p className="text-xs md:text-sm text-gray-700 mb-2">
              현재 WITHME는 인테리어 전자계약 서비스의{" "}
              <span className="font-semibold">프로토타입 단계</span>로, 실제
              광고비는 청구되지 않습니다.
            </p>
            <ul className="text-[11px] text-gray-600 list-disc list-inside space-y-1 mb-3">
              <li>프로토타입 기간: 배너 노출·클릭 통계 테스트, 비용 0원</li>
              <li>정식 오픈 이후: 월 정액 또는 클릭/계약 기반 요금제 검토</li>
              <li>테스트 결과는 예비창업패키지 심사용 지표로 활용 예정</li>
            </ul>
            <div className="flex justify-end">
              <button
                onClick={() => setShowAdFreeInfo(false)}
                className="px-3 py-1 rounded-md bg-orange-600 text-white text-xs"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
