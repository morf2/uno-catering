import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[900px] px-6 py-[120px] text-center">
        <h1 className="text-[48px] md:text-[72px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]">
          ПОЛИТИКА
          <br />
          КОНФИДЕНЦИАЛЬНОСТИ
        </h1>

        <p className="mt-10 text-[20px] leading-[150%] text-[#5E675B]">
          Страница находится в разработке. Полный текст политики конфиденциальности
          будет опубликован здесь в ближайшее время.
        </p>

        <Link
          href="/"
          className="
            mt-16 inline-flex h-[66px] w-[271px] items-center justify-center
            rounded-full text-[22px] font-medium tracking-[-0.07em] text-white
            shadow-[0_10px_25px_rgba(63,81,60,0.25)]
            transition-transform hover:scale-105
          "
          style={{
            background: "linear-gradient(90deg,#85A182 0%,#3F513C 100%)",
          }}
        >
          НА ГЛАВНУЮ
        </Link>
      </div>
    </main>
  );
}
