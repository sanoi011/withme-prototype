"use client";

import React from "react";

type LineItem = {
  category: string;
  item: string;
  spec: string;
  maker: string;
  unitPriceMaterial: string;
  unitPriceLabor: string;
  unitPriceExpense: string;
  unitPriceTotal: string;
  amountMaterial: string;
  amountLabor: string;
  amountExpense: string;
  amountTotal: string;
  memo: string;
};

export default function ContractPage() {
  const [step, setStep] = React.useState(1);

  // 1단계: 업체 기본정보
  const [contractorName, setContractorName] = React.useState("");
  const [contractorRep, setContractorRep] = React.useState("");
  const [businessNumber, setBusinessNumber] = React.useState("");

  // 2단계: 표준계약서 전문 + 특약 + 갑/을 정보
  const [standardContractText, setStandardContractText] = React.useState(
    "※ 여기에 공정거래위원회 「실내건축 표준계약서」 전문을 붙여넣어 사용하세요.\n※ 프로토타입에서는 실제 원문을 제공하지 않고, 입력 영역만 제공합니다."
  );
  const [specialTerms, setSpecialTerms] = React.useState("");

  const [customerName, setCustomerName] = React.useState("");
  const [customerRRN, setCustomerRRN] = React.useState("");
  const [customerAddress, setCustomerAddress] = React.useState("");
  const [customerAgree1, setCustomerAgree1] = React.useState(false);
  const [customerAgree2, setCustomerAgree2] = React.useState(false);

  const [contractorSignatureName, setContractorSignatureName] =
    React.useState("");

  const [step2MissingFields, setStep2MissingFields] = React.useState<string[]>(
    []
  );

  // 3단계: 공사내역 + 도면 첨부
  const [lineItems, setLineItems] = React.useState<LineItem[]>([
    {
      category: "타일공사",
      item: "300×300 바닥 타일",
      spec: "300×300",
      maker: "KCC",
      unitPriceMaterial: "25,000",
      unitPriceLabor: "40,000",
      unitPriceExpense: "15,000",
      unitPriceTotal: "80,000",
      amountMaterial: "250,000",
      amountLabor: "400,000",
      amountExpense: "150,000",
      amountTotal: "800,000",
      memo: "주방 쪽은 무광 타일로 변경 요청",
    },
    {
      category: "도장/도배",
      item: "실크벽지",
      spec: "합지+실크 혼합",
      maker: "LG하우시스",
      unitPriceMaterial: "18,000",
      unitPriceLabor: "35,000",
      unitPriceExpense: "10,000",
      unitPriceTotal: "63,000",
      amountMaterial: "180,000",
      amountLabor: "350,000",
      amountExpense: "100,000",
      amountTotal: "630,000",
      memo: "색상·자재 모두 확정",
    },
  ]);

  const [uploadedDrawings, setUploadedDrawings] = React.useState<File[]>([]);

  // 4단계: 공정표 (간단한 가로 막대 그래프용 더미 데이터)
  const [scheduleData, setScheduleData] = React.useState([
    { name: "철거", days: 2 },
    { name: "목공/수장", days: 5 },
    { name: "타일·욕실", days: 4 },
    { name: "도장·도배", days: 3 },
  ]);

  const [projectStart, setProjectStart] = React.useState("");
  const [projectEnd, setProjectEnd] = React.useState("");

  // 5단계: 최종 요약 서명
  const [finalCustomerSignature, setFinalCustomerSignature] =
    React.useState("");
  const [finalContractorSignature, setFinalContractorSignature] =
    React.useState("");

  // 6단계: 설문 팝업
  const [showSurvey, setShowSurvey] = React.useState(false);
  const [surveyText, setSurveyText] = React.useState("");
  const [surveyScores, setSurveyScores] = React.useState<Record<string, number>>(
    {}
  );
  const [surveySubmitted, setSurveySubmitted] = React.useState(false);

  // 단순 유효성 체크: 2단계 필수 항목
  const validateStep2 = () => {
    const missing: string[] = [];
    if (!customerName.trim()) missing.push("customerName");
    if (!customerRRN.trim()) missing.push("customerRRN");
    if (!customerAddress.trim()) missing.push("customerAddress");
    if (!contractorName.trim()) missing.push("contractorName");
    if (!contractorRep.trim()) missing.push("contractorRep");
    if (!businessNumber.trim()) missing.push("businessNumber");
    if (!customerAgree1) missing.push("agree1");
    if (!customerAgree2) missing.push("agree2");

    setStep2MissingFields(missing);
    return missing.length === 0;
  };

  const goNext = () => {
    if (step === 2) {
      if (!validateStep2()) {
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, 6));
  };

  const goPrev = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const maxScheduleDays = Math.max(...scheduleData.map((d) => d.days), 1);

  const handleLineItemChange = (
    index: number,
    field: keyof LineItem,
    value: string
  ) => {
    setLineItems((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  const addLineItem = () => {
    setLineItems((prev) => [
      ...prev,
      {
        category: "",
        item: "",
        spec: "",
        maker: "",
        unitPriceMaterial: "",
        unitPriceLabor: "",
        unitPriceExpense: "",
        unitPriceTotal: "",
        amountMaterial: "",
        amountLabor: "",
        amountExpense: "",
        amountTotal: "",
        memo: "",
      },
    ]);
  };

  const handleDrawingChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    if (!e.target.files) return;
    setUploadedDrawings(Array.from(e.target.files));
  };

  const surveyItems = [
    "계약서 작성 단계 구성",
    "표준계약서 화면 가독성",
    "공사내역서 입력 편의성",
    "도면 첨부/확인 흐름",
    "공정표(막대그래프) 이해도",
    "최종요약·전자서명 화면",
    "화면 디자인/가독성",
    "서비스 전체 속도·반응성",
    "전체 만족도",
    "지인/업체에 추천 의향",
  ];

  const handleSurveyScoreChange = (key: string, score: number) => {
    setSurveyScores((prev) => ({ ...prev, [key]: score }));
  };

  const submitSurvey = () => {
    setSurveySubmitted(true);
    // 실제로는 여기서 서버에 전송
    setTimeout(() => {
      setShowSurvey(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER – 홈과 동일한 느낌 */}
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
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
            <span className="hidden md:inline text-xs text-gray-400">
              인테리어 전자계약 프로토타입
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <span className="px-2 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-100">
              STEP {step} / 6
            </span>
            <a
              href="/"
              className="px-3 py-1.5 rounded-full border text-gray-700"
            >
              메인으로
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">계약서 작성</h1>
        <p className="text-xs md:text-sm text-gray-600 mb-4">
          WITHME에서는 인테리어 공사를 위해 필요한{" "}
          <span className="font-semibold">표준계약서 · 공사내역서 · 공정표 · 전자서명</span>
          을 단계별로 한 번에 진행할 수 있습니다. (현재는 프로토타입으로 실제
          결제는 발생하지 않습니다.)
        </p>

        {/* 상단 탭 */}
        <div className="flex flex-wrap gap-2 text-xs md:text-sm font-medium mb-4">
          {[
            "1단계 · 업체 검색/기본정보",
            "2단계 · 표준계약서 전문 & 특약",
            "3단계 · 공사내역서 & 도면",
            "4단계 · 공정표 & 상호확인",
            "5단계 · 최종 요약 & 전자서명",
            "6단계 · 서비스 이용료(테스트) & 설문",
          ].map((label, idx) => {
            const s = idx + 1;
            return (
              <button
                key={label}
                onClick={() => setStep(s)}
                className={`px-3 py-1.5 rounded-full border ${
                  step === s
                    ? "bg-orange-600 text-white border-orange-600"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 단계별 내용 */}
        {step === 1 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              1단계 · 업체 검색 및 기본 정보
            </h2>
            <p className="text-xs text-gray-600">
              인테리어 시공업체 정보를 입력하거나, 추후 국세청/공공 API와 연동하여
              사업자 정보를 조회할 수 있도록 설계된 화면입니다.
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="space-y-2">
                <p className="font-medium text-gray-700">
                  사업자 조회 (API 연동 예정)
                </p>
                <label className="block">
                  <span className="text-gray-600 text-xs">사업자등록번호</span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="예: 123-45-67890"
                    value={businessNumber}
                    onChange={(e) => setBusinessNumber(e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="text-gray-600 text-xs">
                    상호(법인명) / 업체명
                  </span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="예: WITHME 인테리어"
                    value={contractorName}
                    onChange={(e) => setContractorName(e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="text-gray-600 text-xs">대표자 이름</span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="예: 홍길동"
                    value={contractorRep}
                    onChange={(e) => setContractorRep(e.target.value)}
                  />
                </label>
                <button className="mt-2 px-3 py-1.5 rounded-md border text-xs text-gray-700 bg-gray-50">
                  (데모) 사업자정보 조회 – 실제 서비스에서는 국세청 API 연동
                </button>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-700">발주자(고객) 정보</p>
                <label className="block">
                  <span className="text-gray-600 text-xs">고객 이름</span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="예: 김OO"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="text-gray-600 text-xs">연락처</span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="010-0000-0000"
                  />
                </label>
                <label className="block">
                  <span className="text-gray-600 text-xs">
                    공사 장소 주소 (현장)
                  </span>
                  <input
                    className="mt-1 border rounded px-2 py-1 w-full"
                    placeholder="예: 서울시 ○○구 ○○로 123, ○○아파트 101동 1001호"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 text-xs md:text-sm mt-4">
              <button
                onClick={goNext}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                다음 단계 (표준계약서 전문)
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              2단계 · 공정거래위원회 표준 인테리어 계약서 (전문) & 특약
            </h2>
            <p className="text-xs text-gray-600">
              공정거래위원회 표준 인테리어 계약서의{" "}
              <span className="font-semibold">전문 전체</span>를 이 화면에서
              확인하고, 아래에 특약사항·갑/을 정보를 입력합니다.
              <br />
              ※ 실제 서비스에서는 공정위에서 제공하는 공식 전문을 사용해야 하며,
              여기서는 전문을 붙여넣는 입력 영역만 제공합니다.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-medium text-gray-700 text-sm">
                  표준계약서 전문
                </p>
                <span className="text-[11px] text-gray-400">
                  공정거래위원회 로고 + 전문 (붙여넣기)
                </span>
              </div>
              <textarea
                className="border rounded-lg px-2 py-2 w-full h-48 text-xs md:text-sm bg-gray-50"
                value={standardContractText}
                onChange={(e) => setStandardContractText(e.target.value)}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="space-y-2">
                <p className="font-medium text-gray-700">
                  특약사항 (자유롭게 입력)
                </p>
                <textarea
                  className="border rounded px-2 py-2 w-full h-28"
                  placeholder="예: 공사기간 지연 시 지체상금, 추가공사 발생 시 견적·승인 절차 등"
                  value={specialTerms}
                  onChange={(e) => setSpecialTerms(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-700">
                  갑/을 서명 정보 (필수 입력)
                </p>

                {/* 갑 – 고객 */}
                <div className="border rounded-lg p-2 space-y-1">
                  <p className="text-xs font-semibold text-gray-700">
                    갑 (발주자, 고객)
                  </p>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      이름{" "}
                      {step2MissingFields.includes("customerName") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      주민등록번호 (마스킹 권장){" "}
                      {step2MissingFields.includes("customerRRN") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full"
                      placeholder="예: 앞 6자리 + 뒤 7자리 중 일부만"
                      value={customerRRN}
                      onChange={(e) => setCustomerRRN(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      주소{" "}
                      {step2MissingFields.includes("customerAddress") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">서명란</span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full"
                      placeholder="예: 김OO (전자서명)"
                      value={finalCustomerSignature}
                      onChange={(e) => setFinalCustomerSignature(e.target.value)}
                    />
                  </label>
                </div>

                {/* 을 – 업체 */}
                <div className="border rounded-lg p-2 space-y-1">
                  <p className="text-xs font-semibold text-gray-700">
                    을 (시공업체)
                  </p>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      상호(법인명){" "}
                      {step2MissingFields.includes("contractorName") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full bg-gray-50"
                      value={contractorName}
                      onChange={(e) => setContractorName(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      대표자명{" "}
                      {step2MissingFields.includes("contractorRep") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full bg-gray-50"
                      value={contractorRep}
                      onChange={(e) => setContractorRep(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">
                      사업자등록번호{" "}
                      {step2MissingFields.includes("businessNumber") && (
                        <span className="text-red-500 ml-1">필수입력</span>
                      )}
                    </span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full bg-gray-50"
                      value={businessNumber}
                      onChange={(e) => setBusinessNumber(e.target.value)}
                    />
                  </label>
                  <label className="block">
                    <span className="text-gray-600 text-xs">서명란</span>
                    <input
                      className="mt-1 border rounded px-2 py-1 w-full"
                      placeholder="예: WITHME 인테리어 대표 홍길동 (전자서명)"
                      value={contractorSignatureName}
                      onChange={(e) =>
                        setContractorSignatureName(e.target.value)
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-2 grid md:grid-cols-2 gap-4 text-xs">
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={customerAgree1}
                  onChange={(e) => setCustomerAgree1(e.target.checked)}
                />
                <span className="text-gray-700">
                  공정거래위원회 표준 인테리어 계약서 전문과 특약사항을 모두
                  읽고, 주요 내용을 이해했습니다.
                  {step2MissingFields.includes("agree1") && (
                    <span className="text-red-500 ml-1">필수입력</span>
                  )}
                </span>
              </label>
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={customerAgree2}
                  onChange={(e) => setCustomerAgree2(e.target.checked)}
                />
                <span className="text-gray-700">
                  하자보수, 추가공사, 계약해제·해지, 지체상금 등 주요 조항을
                  충분히 확인했습니다.
                  {step2MissingFields.includes("agree2") && (
                    <span className="text-red-500 ml-1">필수입력</span>
                  )}
                </span>
              </label>
            </div>

            {step2MissingFields.length > 0 && (
              <p className="mt-2 text-xs text-red-500">
                * 표시된 필수 항목을 모두 입력·체크해야 다음 단계로 이동할 수
                있습니다.
              </p>
            )}

            <div className="flex justify-between gap-2 text-xs md:text-sm mt-4">
              <button
                onClick={goPrev}
                className="px-4 py-2 rounded-md bg-white border"
              >
                이전 단계로
              </button>
              <button
                onClick={goNext}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                다음 단계 (공사내역서 & 도면)
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              3단계 · 공사내역서 & 공사도면 첨부
            </h2>
            <p className="text-xs text-gray-600">
              공사내역서를 WITHME 양식으로 작성하고, 업체가 사용하던 엑셀/워드
              내역서나 공사도면을 함께 첨부하는 단계입니다.
              <br />
              추후에는 엑셀·PDF 내역서를 자동으로 이 양식에 변환하는 기능을
              연동할 수 있도록 설계합니다.
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-gray-700">
                  공사내역서 (세부 항목 입력)
                </p>
                <button
                  onClick={addLineItem}
                  className="px-3 py-1 rounded-md bg-orange-50 text-orange-700 text-xs border border-orange-100"
                >
                  항목 추가
                </button>
              </div>

              <div className="overflow-x-auto text-xs md:text-sm">
                <table className="w-full min-w-[900px] border">
                  <thead>
                    <tr className="bg-gray-50 border-b text-[11px]">
                      <th className="py-2 px-2 text-left border-r">공종</th>
                      <th className="py-2 px-2 text-left border-r">부위/아이템</th>
                      <th className="py-2 px-2 text-left border-r">규격</th>
                      <th className="py-2 px-2 text-left border-r">제조사</th>
                      <th className="py-2 px-2 text-center border-r" colSpan={4}>
                        단가
                      </th>
                      <th className="py-2 px-2 text-center border-r" colSpan={4}>
                        공사금액
                      </th>
                      <th className="py-2 px-2 text-left">고객 메모</th>
                    </tr>
                    <tr className="bg-gray-50 border-b text-[10px]">
                      <th className="border-r" />
                      <th className="border-r" />
                      <th className="border-r" />
                      <th className="border-r" />
                      <th className="border-r">재료비</th>
                      <th className="border-r">노무비</th>
                      <th className="border-r">경비</th>
                      <th className="border-r">합계</th>
                      <th className="border-r">재료비</th>
                      <th className="border-r">노무비</th>
                      <th className="border-r">경비</th>
                      <th className="border-r">합계</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {lineItems.map((item, index) => (
                      <tr key={index} className="border-b text-[11px]">
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full"
                            value={item.category}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "category",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full"
                            value={item.item}
                            onChange={(e) =>
                              handleLineItemChange(index, "item", e.target.value)
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full"
                            value={item.spec}
                            onChange={(e) =>
                              handleLineItemChange(index, "spec", e.target.value)
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full"
                            value={item.maker}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "maker",
                                e.target.value
                              )
                            }
                          />
                        </td>

                        {/* 단가 */}
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.unitPriceMaterial}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "unitPriceMaterial",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.unitPriceLabor}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "unitPriceLabor",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.unitPriceExpense}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "unitPriceExpense",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.unitPriceTotal}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "unitPriceTotal",
                                e.target.value
                              )
                            }
                          />
                        </td>

                        {/* 공사금액 */}
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.amountMaterial}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "amountMaterial",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.amountLabor}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "amountLabor",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.amountExpense}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "amountExpense",
                                e.target.value
                              )
                            }
                          />
                        </td>
                        <td className="py-1 px-1 border-r">
                          <input
                            className="border rounded px-1 py-0.5 w-full text-right"
                            value={item.amountTotal}
                            onChange={(e) =>
                              handleLineItemChange(
                                index,
                                "amountTotal",
                                e.target.value
                              )
                            }
                          />
                        </td>

                        <td className="py-1 px-1">
                          <input
                            className="border rounded px-1 py-0.5 w-full"
                            value={item.memo}
                            onChange={(e) =>
                              handleLineItemChange(index, "memo", e.target.value)
                            }
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 도면 첨부 */}
            <div className="mt-4 grid md:grid-cols-[2fr,1fr] gap-4 text-xs md:text-sm">
              <div>
                <p className="font-medium text-gray-700 mb-1">
                  공사 도면 첨부 (PDF, 이미지 등)
                </p>
                <input
                  type="file"
                  multiple
                  onChange={handleDrawingChange}
                  className="text-xs"
                />
                <p className="mt-1 text-[11px] text-gray-500">
                  * 프로토타입에서는 파일명을 확인용으로만 표시합니다. 실제
                  서비스에서는 도면 미리보기/다운로드 기능이 추가됩니다.
                </p>
              </div>
              <div className="bg-gray-50 border rounded-lg p-2">
                <p className="text-xs font-medium text-gray-700 mb-1">
                  업로드된 도면 목록
                </p>
                {uploadedDrawings.length === 0 ? (
                  <p className="text-[11px] text-gray-500">
                    아직 첨부된 도면이 없습니다.
                  </p>
                ) : (
                  <ul className="text-[11px] text-gray-700 space-y-1 max-h-24 overflow-y-auto">
                    {uploadedDrawings.map((file, idx) => (
                      <li key={idx}>· {file.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex justify-between gap-2 text-xs md:text-sm mt-4">
              <button
                onClick={goPrev}
                className="px-4 py-2 rounded-md bg-white border"
              >
                이전 단계로
              </button>
              <button
                onClick={goNext}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                다음 단계 (공정표 & 상호확인)
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              4단계 · 공정표 (막대 그래프) & 상호 확인
            </h2>
            <p className="text-xs text-gray-600">
              공사기간의 시작과 끝을 입력하면, 기본 공정표를 제시하고 업체가
              공종별 공사 기간을 조정할 수 있는 단계입니다.
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="space-y-2">
                <p className="font-medium text-gray-700">공사 기간</p>
                <div className="flex gap-2 items-center">
                  <input
                    type="date"
                    className="border rounded px-2 py-1 w-full"
                    value={projectStart}
                    onChange={(e) => setProjectStart(e.target.value)}
                  />
                  <span className="text-gray-500">~</span>
                  <input
                    type="date"
                    className="border rounded px-2 py-1 w-full"
                    value={projectEnd}
                    onChange={(e) => setProjectEnd(e.target.value)}
                  />
                </div>
                <p className="text-[11px] text-gray-500">
                  * 실제 공정표 산정은 시작/종료일과 공종별 소요일을 기준으로
                  계산됩니다. 현재는 데모용 더미 데이터를 사용합니다.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-700">공정표 조정</p>
                <p className="text-[11px] text-gray-500">
                  각 공정별 소요일을 조정하여 전체 공사 기간을 맞출 수 있습니다.
                  (향후에는 마우스로 막대를 드래그하는 형태로 고도화 예정)
                </p>
                <div className="space-y-1">
                  {scheduleData.map((s, idx) => (
                    <div key={s.name} className="flex items-center gap-2">
                      <span className="w-20 text-xs text-gray-700">
                        {s.name}
                      </span>
                      <input
                        type="number"
                        className="border rounded px-1 py-0.5 w-16 text-xs"
                        min={1}
                        value={s.days}
                        onChange={(e) => {
                          const v = Math.max(Number(e.target.value) || 1, 1);
                          setScheduleData((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, days: v } : item
                            )
                          );
                        }}
                      />
                      <span className="text-[11px] text-gray-500">일</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 막대그래프(간단) */}
            <div className="mt-4 bg-gray-50 border rounded-lg p-3">
              <p className="text-xs font-medium text-gray-700 mb-2">
                공정표 미리보기 (가로 막대 그래프, 개략)
              </p>
              <div className="space-y-2">
                {scheduleData.map((s, idx) => (
                  <div key={s.name} className="flex items-center gap-2">
                    <span className="w-20 text-xs text-gray-700">{s.name}</span>
                    <div className="flex-1 h-3 bg-white border rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          idx === 0
                            ? "bg-orange-400"
                            : idx === 1
                            ? "bg-emerald-400"
                            : idx === 2
                            ? "bg-sky-400"
                            : "bg-violet-400"
                        }`}
                        style={{
                          width: `${(s.days / maxScheduleDays) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="w-8 text-right text-[11px] text-gray-500">
                      {s.days}일
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="border rounded-lg p-2 bg-white">
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  1차 업체 확인
                </p>
                <p className="text-[11px] text-gray-500 mb-1">
                  공사금액·공정표를 기준으로 시공업체가 먼저 확인 후, 발주자에게
                  2차 확인 요청을 보냅니다.
                </p>
                <input
                  className="border rounded px-2 py-1 w-full text-xs"
                  placeholder="업체 담당자 이름 / 서명"
                  value={finalContractorSignature}
                  onChange={(e) =>
                    setFinalContractorSignature(e.target.value)
                  }
                />
              </div>
              <div className="border rounded-lg p-2 bg-white">
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  2차 발주자 확인
                </p>
                <p className="text-[11px] text-gray-500 mb-1">
                  공사 범위·금액·공정표를 최종 검토하고, 발주자가 확인 서명을
                  합니다.
                </p>
                <input
                  className="border rounded px-2 py-1 w-full text-xs"
                  placeholder="발주자 이름 / 서명"
                  value={finalCustomerSignature}
                  onChange={(e) => setFinalCustomerSignature(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between gap-2 text-xs md:text-sm mt-4">
              <button
                onClick={goPrev}
                className="px-4 py-2 rounded-md bg-white border"
              >
                이전 단계로
              </button>
              <button
                onClick={goNext}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                다음 단계 (최종 요약 & 전자서명)
              </button>
            </div>
          </section>
        )}

        {step === 5 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              5단계 · 최종 요약 & 전자서명 화면
            </h2>
            <p className="text-xs text-gray-600">
              실제 계약서 PDF로 변환되기 전에,{" "}
              <span className="font-semibold">
                표준계약서 전문 · 특약 · 공사내역서 · 도면 정보
              </span>
              를 한 화면에서 스크롤로 모두 확인하고 최종 서명하는 단계입니다.
            </p>

            {/* 계약서 전문 */}
            <div className="border rounded-lg p-3 bg-gray-50 max-h-48 overflow-y-auto">
              <p className="text-xs font-semibold text-gray-700 mb-1">
                ① 공정거래위원회 표준 인테리어 계약서 (전문)
              </p>
              <pre className="text-[11px] whitespace-pre-wrap text-gray-700">
                {standardContractText}
              </pre>
              {specialTerms.trim() && (
                <>
                  <p className="mt-2 text-xs font-semibold text-gray-700">
                    [특약사항]
                  </p>
                  <pre className="text-[11px] whitespace-pre-wrap text-gray-700">
                    {specialTerms}
                  </pre>
                </>
              )}
            </div>

            {/* 공사내역서 */}
            <div className="border rounded-lg p-3 bg-white max-h-60 overflow-x-auto overflow-y-auto">
              <p className="text-xs font-semibold text-gray-700 mb-1">
                ② 공사내역서 (A4 가로 방향 출력용)
              </p>
              <table className="w-full min-w-[900px] border text-[11px]">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="py-1 px-1 border-r">공종</th>
                    <th className="py-1 px-1 border-r">부위/아이템</th>
                    <th className="py-1 px-1 border-r">규격</th>
                    <th className="py-1 px-1 border-r">제조사</th>
                    <th className="py-1 px-1 border-r">단가(재)</th>
                    <th className="py-1 px-1 border-r">단가(노)</th>
                    <th className="py-1 px-1 border-r">단가(경)</th>
                    <th className="py-1 px-1 border-r">단가(합계)</th>
                    <th className="py-1 px-1 border-r">금액(재)</th>
                    <th className="py-1 px-1 border-r">금액(노)</th>
                    <th className="py-1 px-1 border-r">금액(경)</th>
                    <th className="py-1 px-1 border-r">금액(합계)</th>
                    <th className="py-1 px-1">고객 메모</th>
                  </tr>
                </thead>
                <tbody>
                  {lineItems.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-1 px-1 border-r">{item.category}</td>
                      <td className="py-1 px-1 border-r">{item.item}</td>
                      <td className="py-1 px-1 border-r">{item.spec}</td>
                      <td className="py-1 px-1 border-r">{item.maker}</td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.unitPriceMaterial}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.unitPriceLabor}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.unitPriceExpense}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.unitPriceTotal}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.amountMaterial}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.amountLabor}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.amountExpense}
                      </td>
                      <td className="py-1 px-1 border-r text-right">
                        {item.amountTotal}
                      </td>
                      <td className="py-1 px-1 text-[11px]">{item.memo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 도면 */}
            <div className="border rounded-lg p-3 bg-gray-50">
              <p className="text-xs font-semibold text-gray-700 mb-1">
                ③ 공사 도면 파일
              </p>
              {uploadedDrawings.length === 0 ? (
                <p className="text-[11px] text-gray-500">
                  첨부된 도면 파일이 없습니다. (3단계에서 도면을 첨부하면 이곳에
                  표시됩니다.)
                </p>
              ) : (
                <ul className="text-[11px] text-gray-700 space-y-1 max-h-24 overflow-y-auto">
                  {uploadedDrawings.map((f, i) => (
                    <li key={i}>· {f.name}</li>
                  ))}
                </ul>
              )}
              <p className="mt-1 text-[11px] text-gray-500">
                * 실제 구현 시에는 각 도면 파일을 PDF/이미지 미리보기 형태로
                제공할 수 있습니다.
              </p>
            </div>

            {/* 최종 서명란 */}
            <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="border rounded-lg p-3 bg-white">
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  갑 (발주자) 최종 확인 및 전자서명
                </p>
                <p className="text-[11px] text-gray-500 mb-1">
                  위 계약서 전문 및 공사내역서, 공사 도면 내용을 모두 확인하였고,
                  이에 동의합니다.
                </p>
                <input
                  className="border rounded px-2 py-1 w-full text-xs"
                  placeholder="발주자 이름 / 전자서명"
                  value={finalCustomerSignature}
                  onChange={(e) => setFinalCustomerSignature(e.target.value)}
                />
              </div>
              <div className="border rounded-lg p-3 bg-white">
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  을 (시공업체) 최종 확인 및 전자서명
                </p>
                <p className="text-[11px] text-gray-500 mb-1">
                  상기 계약 내용과 공사내역, 공사 도면에 따라 성실히 시공할 것을
                  약속합니다.
                </p>
                <input
                  className="border rounded px-2 py-1 w-full text-xs"
                  placeholder="업체명 / 대표자명 / 전자서명"
                  value={finalContractorSignature}
                  onChange={(e) =>
                    setFinalContractorSignature(e.target.value)
                  }
                />
              </div>
            </div>

            <div className="flex justify-between gap-2 text-xs md:text-sm mt-4">
              <button
                onClick={goPrev}
                className="px-4 py-2 rounded-md bg-white border"
              >
                이전 단계로
              </button>
              <button
                onClick={goNext}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                6단계 (서비스 이용료 & 설문)
              </button>
            </div>
          </section>
        )}

        {step === 6 && (
          <section className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">
              6단계 · 서비스 이용료 (테스트 기간 무료) & 만족도 설문
            </h2>
            <p className="text-xs text-gray-600">
              WITHME 전자계약 서비스는 정식 오픈 시{" "}
              <span className="font-semibold">계약 1건당 10,000원</span>을
              과금할 예정입니다. 현재는{" "}
              <span className="font-semibold text-orange-600">
                프로토타입 테스트 기간으로 실제 결제는 발생하지 않습니다.
              </span>
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
              <div className="border rounded-lg p-3 bg-gray-50">
                <p className="font-medium text-gray-800 mb-1">
                  발주자(고객) 이용료
                </p>
                <p className="text-sm font-semibold">
                  정상요금 10,000원 →{" "}
                  <span className="text-orange-600">테스트 기간 0원</span>
                </p>
                <p className="mt-1 text-[11px] text-gray-500">
                  실제 서비스에서는 전자서명 완료 후 즉시 결제가 연동됩니다.
                </p>
              </div>
              <div className="border rounded-lg p-3 bg-gray-50">
                <p className="font-medium text-gray-800 mb-1">
                  시공업체 이용료
                </p>
                <p className="text-sm font-semibold">
                  정상요금 10,000원 →{" "}
                  <span className="text-orange-600">테스트 기간 0원</span>
                </p>
                <p className="mt-1 text-[11px] text-gray-500">
                  계약서 보관, 이력 관리, 통계 기능을 포함한 요금 구조입니다.
                </p>
              </div>
            </div>

            <p className="mt-2 text-xs text-gray-700">
              아래 버튼을 누르면 결제 대신{" "}
              <span className="font-semibold">사용자 설문조사 팝업</span>이 뜨고,
              프로토타입 개선을 위한 피드백을 수집합니다.
            </p>

            <div className="flex justify-between gap-2 text-xs md:text-sm mt-3">
              <button
                onClick={goPrev}
                className="px-4 py-2 rounded-md bg-white border"
              >
                이전 단계로
              </button>
              <button
                onClick={() => setShowSurvey(true)}
                className="px-4 py-2 rounded-md bg-orange-600 text-white"
              >
                설문조사 작성 후 계약 완료 처리
              </button>
            </div>
          </section>
        )}
      </main>

      {/* 설문조사 팝업 */}
      {showSurvey && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-30">
          <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold">WITHME 프로토타입 설문</h2>
              <button
                onClick={() => setShowSurvey(false)}
                className="text-gray-400 hover:text-gray-600 text-lg"
              >
                ×
              </button>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              실제 계약 대신, 서비스 개선을 위한 간단한 설문을 부탁드립니다.
              (불편했던 점을 솔직하게 적어주시면 큰 도움이 됩니다.)
            </p>

            <div className="space-y-3 text-xs md:text-sm">
              <div>
                <p className="font-medium text-gray-700 mb-1">
                  1. 가장 불편했던 점 / 개선되었으면 하는 점
                </p>
                <textarea
                  className="border rounded px-2 py-1 w-full h-20 text-xs"
                  placeholder="자유롭게 적어주세요."
                  value={surveyText}
                  onChange={(e) => setSurveyText(e.target.value)}
                />
              </div>

              <div>
                <p className="font-medium text-gray-700 mb-1">
                  2. 항목별 만족도 (불편 ~ 매우 만족)
                </p>
                <div className="space-y-2">
                  {surveyItems.map((label) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-[11px] md:text-xs text-gray-700">
                        {label}
                      </span>
                      <div className="flex items-center gap-1 text-[11px]">
                        {[
                          "불편",
                          "다소 불편",
                          "보통",
                          "만족",
                          "매우 만족",
                        ].map((txt, idx) => {
                          const score = idx + 1;
                          return (
                            <label
                              key={txt}
                              className="flex items-center gap-0.5"
                            >
                              <input
                                type="radio"
                                name={label}
                                className="w-3 h-3"
                                checked={surveyScores[label] === score}
                                onChange={() =>
                                  handleSurveyScoreChange(label, score)
                                }
                              />
                              <span className="hidden md:inline">
                                {score}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {surveySubmitted && (
              <p className="mt-3 text-xs text-emerald-600">
                설문이 저장되었습니다. 소중한 의견 감사합니다! (실제 서비스에서는
                서버로 전송됩니다.)
              </p>
            )}

            <div className="mt-4 flex justify-between gap-2 text-xs md:text-sm">
              <button
                onClick={() => setShowSurvey(false)}
                className="px-3 py-1.5 rounded-md border bg-white"
              >
                나중에 하기
              </button>
              <button
                onClick={submitSurvey}
                className="px-3 py-1.5 rounded-md bg-orange-600 text-white"
              >
                설문 제출하고 계약 완료 처리
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
