"use client";

import React from "react";

export default function AdminPage() {
  const visitors = [30, 45, 60, 80, 120, 150, 180]; // 예시: 요일/일자별 접속 수
  const signups = [1, 2, 3, 4, 5, 6, 7]; // 예시: 일자별 가입자 수
  const contracts = [0, 1, 1, 3, 4, 5, 7]; // 예시: 완료된 계약 건수 (가정)

  const maxVisitors = Math.max(...visitors, 1);
  const maxContracts = Math.max(...contracts, 1);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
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
            관리자 페이지 (프로토타입 통계 데모)
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          관리자 통계 & 매출 추정
        </h1>
        <p className="text-xs md:text-sm text-gray-600">
          실제 서비스 오픈 시, 접속자 수·회원가입 수·계약 건수·매출 추이를
          확인할 수 있는 관리자 대시보드 프로토타입입니다.
          <br />
          예비창업패키지 심사 시, 이 화면을 통해{" "}
          <span className="font-semibold">데이터 기반 성장 가능성</span>을 보여줄
          수 있습니다.
        </p>

        <section className="grid md:grid-cols-3 gap-4">
          <StatCard title="오늘 접속자 수 (예시)" value="180명" />
          <StatCard title="누적 회원가입 (예시)" value="73명" />
          <StatCard title="누적 계약 완료 (예시)" value="21건" />
        </section>

        {/* 접속자 그래프 */}
        <section className="bg-white border rounded-xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold mb-1">
            최근 7일 접속자 수 (가상 데이터)
          </h2>
          <p className="text-[11px] text-gray-500 mb-3">
            실제 서비스에서는 접속 로그를 기반으로 자동 집계됩니다.
          </p>
          <div className="h-40 flex items-end gap-2">
            {visitors.map((v, idx) => (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-end gap-1"
              >
                <div
                  className="w-full bg-orange-200 rounded-t"
                  style={{ height: `${(v / maxVisitors) * 100}%` }}
                />
                <span className="text-[10px] text-gray-500">D-{6 - idx}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 계약건수 & 매출 추정 */}
        <section className="bg-white border rounded-xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold mb-1">
            계약 건수 & 매출 추정 (계약 1건당 10,000원 가정)
          </h2>
          <p className="text-[11px] text-gray-500 mb-3">
            테스트 기간 동안 실제 결제는 이루어지지 않지만, 계약 완료 건수를
            기준으로 매출을 가정해볼 수 있습니다.
          </p>
          <div className="h-40 flex items-end gap-2 mb-3">
            {contracts.map((c, idx) => (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-end gap-1"
              >
                <div
                  className="w-full bg-emerald-200 rounded-t"
                  style={{ height: `${(c / maxContracts) * 100}%` }}
                />
                <span className="text-[10px] text-gray-500">W{idx + 1}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-700">
            예시) 최근 7주 동안 계약 완료 21건 × 10,000원 ={" "}
            <span className="font-semibold">210,000원</span> 매출 (가정 값)
          </p>
        </section>

        <section className="bg-white border rounded-xl p-4 shadow-sm">
          <h2 className="text-sm font-semibold mb-1">설문 응답 데이터 활용</h2>
          <p className="text-xs text-gray-600 mb-2">
            6단계에서 수집한 이용자 설문(불편사항, 만족도 5점 척도)을{" "}
            <span className="font-semibold">
              기능별 개선 우선순위·제품 피벗 여부
            </span>
            를 판단하는 근거로 사용할 수 있습니다.
          </p>
          <ul className="text-[11px] text-gray-600 list-disc list-inside space-y-1">
            <li>가장 불편했던 단계(예: 공사내역 입력)를 집중 개선</li>
            <li>만족도가 높은 기능(공정표, 전자서명 등)을 핵심 가치로 강조</li>
            <li>예비창업패키지 발표 자료에 실제 설문 결과 그래프를 삽입</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm">
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
