"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// TODO: замените на реальный email, когда он будет предоставлен клиентом.
const CONTACT_EMAIL = "info@example.com";
const CONTACT_PHONE_DISPLAY = "8-913-220-43-83";
const CONTACT_PHONE_HREF = "tel:+79132204383";

const guestLinks = [
  { label: "Меню", href: "/#menu" },
  { label: "Политика конфиденциальности", href: "/privacy-policy" },
  { label: "Пользовательское соглашение", href: "/terms" },
];

export default function Footer() {
  return (
    <motion.footer
      id="footer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="
        footer-section
        mt-[120px]
        w-full
        min-h-[260px]
        flex
        items-center
        py-12 md:py-16
      "
      style={{
        background: "rgba(133,161,130,0.75)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div
        className="
          footer-wrapper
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
          md:items-start
          justify-between
          gap-12
          md:gap-10
          lg:gap-16
          text-center
          md:text-left
        "
      >
        {/* Гостям */}
        <div className="footer-guests flex flex-col items-center md:items-start">
          <h3 className="text-white text-[24px] md:text-[28px] font-bold tracking-[-0.02em]">
            Гостям
          </h3>

          <nav className="mt-6 flex flex-col items-center md:items-start gap-4">
            {guestLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-white/85 text-[16px] md:text-[18px] transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Логотип */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="footer-logo order-first md:order-none md:self-center"
        >
          <Link
            href="/"
            aria-label="Ternov Catering"
            className="brand-logo-frame relative block h-[68px] w-[240px] overflow-hidden sm:h-[78px] sm:w-[280px]"
          >
            <Image
              src="/images/ternov-catering-logo.png"
              alt="Ternov Catering"
              width={1500}
              height={1500}
              sizes="(max-width: 640px) 240px, 280px"
              className="h-full w-full object-cover mix-blend-multiply transition-transform duration-500 hover:scale-[1.02]"
            />
          </Link>
        </motion.div>

        {/* Контакты */}
        <div className="footer-contacts flex flex-col items-center md:items-end">
          <h3 className="text-white text-[24px] md:text-[28px] font-bold tracking-[-0.02em]">
            Контакты
          </h3>

          <a
            href={CONTACT_PHONE_HREF}
            className="
              mt-6
              text-white
              text-[26px] md:text-[36px]
              font-bold
              tracking-[-0.04em]
              transition-all
              duration-300
              hover:opacity-80
            "
          >
            {CONTACT_PHONE_DISPLAY}
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="
              mt-3
              text-white/85
              text-[16px] md:text-[18px]
              transition-all
              duration-300
              hover:text-white
            "
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
