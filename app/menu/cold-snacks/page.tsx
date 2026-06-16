import Link from "next/link";
import Image from "next/image";

export default function ColdSnacksPage() {
  return (
    <main style={{ minHeight: "100vh" }}>
      <div
        className="menu-page-wrapper"
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "20px 40px 80px",
        }}
      >
        <h1
          className="menu-page-title"
          style={{
            fontSize: "96px",
            fontWeight: 700,
            lineHeight: "90%",
            letterSpacing: "-0.07em",
            color: "#465A45",
            marginBottom: "67px",
          }}
        >
          Холодные закуски
        </h1>

        <div
          className="menu-page-content"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "47px",
          }}
        >
          {/* Фото */}
          <div
            className="menu-page-image"
            style={{
              width: "520px",
              flexShrink: 0,
            }}
          >
            <div
              className="menu-page-image-wrapper"
              style={{
                borderRadius: "48px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(70,90,69,0.12)",
              }}
            >
              <Image
                src="/images/menu-2.png"
                alt="Холодные закуски"
                width={520}
                height={360}
                priority
                className="menu-page-image-img"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>

            <Link
              href="/"
              className="menu-page-button"
              style={{
                width: "271px",
                height: "66px",
                marginTop: "165px",
                borderRadius: "101px",
                background:
                  "linear-gradient(90deg,#85A182 0%,#3F513C 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F4F3EE",
                fontSize: "26px",
                fontWeight: 500,
                letterSpacing: "-0.07em",
                textDecoration: "none",
                boxShadow: "0 10px 25px rgba(63,81,60,.25)",
              }}
            >
              НА ГЛАВНУЮ
            </Link>
          </div>

          {/* Список */}
          <div
            className="menu-page-list"
            style={{
              width: "720px",
              color: "#465A45",
              fontSize: "20px",
              fontWeight: 500,
              lineHeight: "140%",
            }}
          >
            <div className="menu-page-list-items">
              <p style={{ marginBottom: "18px" }}>
                Рулетики из баклажана — 80 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Соленья собственного производства — 250 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Свежие овощи — 360 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Маринованные оливки/маслины — 100 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Маринованные грибы с печёным картофелем и прованской сметаной — 150/50 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Ассорти алтайских сыров — 230/30 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Фруктовая тарелка (сезонные фрукты) — 600 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Паштет из печени цыплёнка с желе из просекко и луковым джемом — 300/20 гр.
              </p>

              <p>
                Мясная тарелка собственного производства — 300 гр.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}