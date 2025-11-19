"use client";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-xl space-y-4">
        <h1 className="text-2xl font-bold text-center">WHITHME 회원가입</h1>
        <p className="text-sm text-gray-600 text-center">
          이메일 및 휴대전화 인증을 통해 안전하게 가입하세요.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="block">
              <span className="text-sm text-gray-700">이름 / 상호</span>
              <input
                className="mt-1 border rounded px-3 py-2 w-full"
                placeholder="홍길동 또는 ○○인테리어"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">이메일</span>
              <div className="flex gap-2 mt-1">
                <input
                  className="border rounded px-3 py-2 w-full"
                  placeholder="you@example.com"
                />
                <button className="px-3 py-2 rounded-md bg-gray-900 text-white text-xs">
                  인증요청
                </button>
              </div>
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">휴대전화</span>
              <div className="flex gap-2 mt-1">
                <input
                  className="border rounded px-3 py-2 w-full"
                  placeholder="010-0000-0000"
                />
                <button className="px-3 py-2 rounded-md bg-orange-600 text-white text-xs">
                  인증요청
                </button>
              </div>
            </label>
          </div>

          <div className="space-y-3">
            <label className="block">
              <span className="text-sm text-gray-700">비밀번호</span>
              <input
                type="password"
                className="mt-1 border rounded px-3 py-2 w-full"
                placeholder="8자 이상"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">비밀번호 확인</span>
              <input
                type="password"
                className="mt-1 border rounded px-3 py-2 w-full"
                placeholder="다시 입력"
              />
            </label>

            <label className="flex items-start gap-2 text-xs">
              <input type="checkbox" className="mt-1" />
              <span>이용약관 및 개인정보 처리방침에 동의합니다.</span>
            </label>
          </div>
        </div>

        <button className="w-full bg-orange-600 text-white py-2 rounded-md font-semibold">
          회원가입 완료
        </button>

        <p className="text-center text-sm text-gray-500">
          이미 계정이 있으신가요?{" "}
          <a
            href="/login"
            className="text-orange-600 font-semibold hover:underline"
          >
            로그인
          </a>
        </p>
      </div>
    </div>
  );
}
