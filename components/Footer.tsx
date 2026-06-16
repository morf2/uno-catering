import { FaTelegramPlane, FaVk } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        footer-section
        mt-[120px]
        w-full
        min-h-[220px]
        flex
        items-center
        py-10
      "
      style={{
        background: "rgba(133,161,130,0.75)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1440px]
          px-6
          md:px-12
          lg:px-[120px]
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-10
        "
      >
        {/* Заголовок */}
        <div>
          <h2
            className="
              text-white
              text-[42px]
              md:text-[56px]
              font-bold
              tracking-[-0.04em]
            "
          >
            Контакты
          </h2>
        </div>

        {/* Правая колонка */}
        <div className="flex flex-col items-center md:items-end">
          <a
            href="tel:+79132204383"
            className="
              text-white
              text-[28px]
              md:text-[56px]
              font-bold
              tracking-[-0.04em]
              transition-opacity
              hover:opacity-80
            "
          >
            8-913-220-43-83
          </a>

          <div className="mt-6 flex items-center gap-6">
            <a
              // href="https://t.me/USERNAME"
              target="_blank"
              className="
                text-white
                text-[34px]
                transition-all
                hover:scale-110
              "
            >
              <FaTelegramPlane />
            </a>

            <a
              // href="ССЫЛКА_НА_MAX"
              target="_blank"
              className="
                text-white
                text-[18px]
                font-bold
                border
                border-white/40
                px-4
                py-2
                rounded-full
                transition-all
                hover:bg-white/10
              "
            >
              MAX
            </a>

            <a
              // href="https://vk.com/USERNAME"
              target="_blank"
              className="
                text-white
                text-[34px]
                transition-all
                hover:scale-110
              "
            >
              <FaVk />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}