"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">WHITHME 로그인</h1>
        <p className="text-sm text-gray-600 text-center">
          이메일 또는 휴대전화로 로그인하세요.
        </p>

        <div className="space-y-3">
          <label className="block">
            <span className="text-sm text-gray-700">아이디 (이메일)</span>
            <input
              className="mt-1 border rounded px-3 py-2 w-full"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-700">비밀번호</span>
            <input
              type="password"
              className="mt-1 border rounded px-3 py-2 w-full"
              placeholder="비밀번호 입력"
            />
          </label>

          <button className="w-full bg-orange-600 text-white py-2 rounded-md font-semibold">
            로그인
          </button>
        </div>

        <p className="text-center text-sm text-gray-500">
          계정이 없으신가요?{" "}
          <a
            href="/signup"
            className="text-orange-600 font-semibold hover:underline"
          >
            회원가입
          </a>
        </p>
      </div>
    </div>
  );
}
