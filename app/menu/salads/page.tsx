import Link from "next/link";
import Image from "next/image";

export default function SaladsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
      }}
    >
      <div
        className="menu-page-wrapper"
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "20px 40px 80px",
        }}
      >
        {/* Заголовок */}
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
          Салаты
        </h1>

        {/* Контент */}
        <div
          className="menu-page-content"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "47px",
          }}
        >
          {/* Левая колонка */}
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
                src="/images/menu-3.png"
                alt="Салаты"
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

          {/* Правая колонка */}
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
                Салат с копчёной уткой, вяленой свёклой и орехом пекан на муссе из творожного сыра — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Салат с копчёным лососем, печёным перцем и молодым картофелем с соусом тоннато — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Салат с пастрами из индейки, томатами с пармезаном и злаковыми чипсами — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Салат с ростбифом и прижаренным картофелем в горчичной заправке — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Зелёный фреш-салат (на выбор с лососем или креветкой) с семечками ким чи — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Оливье с говяжьим языком и трюфельным майо — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Оливье с копчёной форелью — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Оливье с пастрами из индейки и устричным айоли — 190 гр.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Салат Капрезе — 190 гр.
              </p>

              <p>
                Греческий салат — 190 гр.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}