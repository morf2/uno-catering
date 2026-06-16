import Link from "next/link";
import Image from "next/image";

export default function CanapesPage() {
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
          Фуршетные закуски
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
                src="/images/menu-1.png"
                alt="Фуршетные закуски"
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
                Бородинский наполеон с щучьей икрой — 40 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Ростбиф с вялеными томатами и сливочной бриошью — 50 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Крем камамбер с грушевым чатни и карамельным пеканом — 40 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Запеченный баклажан со страчателлой и соусом из зелёных трав — 40 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Лосось с кремом из фермерского сыра и красной икрой — 35 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Профитроль с паштетом из печени цыплёнка с желе из просекко — 35 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Эклер "Tre Gusti" (вяленые томаты, сливочный крем, песто из свежей зелени) — 35 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Эклер с креветкой и кремом из авокадо — 35 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Тарталетка с горгонзолой и грушей — 40 гр.
              </p>

              <p>
                Мини-салат (индейка, ростбиф или копчёная утка) — 45 гр.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}