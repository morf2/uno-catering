import Link from "next/link";
import Image from "next/image";

export default function MainCoursePage() {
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
          Индивидуальное основное блюдо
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
                src="/images/menu-4.png"
                alt="Индивидуальное основное блюдо"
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
                Кальмар гриль с цветной капустой и соусом Унаги.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Запечённый лосось с брокколи и цукини с кунжутным соусом.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Треска с кабачком и пряными томатами в соусе белое вино.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Стейк из лосося с молодым картофелем и зелёным горошком.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Хрустящий цыплёнок с листьями романо и выдержанным сыром пармезан.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Трюфельный цыплёнок с картофельным кремом и лимонным шпинатом.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Томлёная щека быка с белыми грибами и картофельным пюре.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Филе миньон с запечёнными овощами и соусом Порто.
              </p>

              <p style={{ marginBottom: "18px" }}>
                Запечённая свиная грудинка в яблочной глазури с брокколи и зернистой горчицей.
              </p>

              <p>
                Язычки ягнёнка с деревенским пюре и крепким мясным соусом.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}