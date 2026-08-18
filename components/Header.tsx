"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OrderModal from "./OrderModal";

const EASE = [0.22, 1, 0.36, 1] as const;

const drawerLinks = [
  { href: "#about", label: "О НАС" },
  { href: "#packages", label: "ПАКЕТЫ" },
  { href: "#menu", label: "МЕНЮ" },
];

const drawerContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const drawerItemVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = 0;
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 100);

      if (currentScrollY < window.innerHeight * 0.8) {
        setVisible(true);
        lastScrollY = currentScrollY;
        clearTimeout(timeout);
        return;
      }

      if (currentScrollY < lastScrollY) {
        setVisible(true);
        clearTimeout(timeout);
      }

      if (currentScrollY > lastScrollY) {
        setVisible(true);
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          setVisible(false);
        }, 1000);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 z-50 w-full transition-all duration-500
          ${visible ? "translate-y-0" : "-translate-y-full"}
          ${scrolled ? "bg-white/30 backdrop-blur-xl shadow-lg" : "bg-transparent"}
        `}
      >
        <div
          className={`
            mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-8 transition-all duration-500
            ${scrolled ? "py-3" : "py-5"}
          `}
        >
          <Link
            href="/"
            aria-label="Ternov Catering"
            className="flex-shrink-0"
          >
            <span
              className={`brand-logo-frame relative block overflow-hidden transition-all duration-500 ${
                scrolled
                  ? "h-[38px] w-[136px] md:h-[44px] md:w-[158px]"
                  : "h-[48px] w-[168px] md:h-[58px] md:w-[208px]"
              }`}
            >
              <Image
                src="/images/ternov-catering-logo.png"
                alt="Ternov Catering"
                width={1500}
                height={1500}
                preload
                sizes="(max-width: 768px) 168px, 208px"
                className="h-full w-full object-cover mix-blend-multiply"
              />
              <span className="brand-logo-sheen" aria-hidden="true" />
            </span>
          </Link>

          <nav className="desktop-menu items-center gap-8">
            <a href="#about" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition-opacity duration-300 hover:opacity-70">
              О НАС
            </a>
            <a href="#packages" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition-opacity duration-300 hover:opacity-70">
              ПАКЕТЫ
            </a>
            <a href="#menu" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition-opacity duration-300 hover:opacity-70">
              МЕНЮ
            </a>
          </nav>

          <motion.button
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="desktop-order-btn rounded-full bg-[#B5C3A9] px-6 xl:px-8 py-3 xl:py-4 text-[16px] xl:text-[18px] font-bold text-white shadow-[0_8px_25px_rgba(181,195,169,0.45)]"
          >
            СДЕЛАТЬ ЗАКАЗ
          </motion.button>

          <button
            className="mobile-burger transition-transform duration-200 active:scale-90"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#465A45" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="
                absolute
                right-0
                top-0
                h-full
                w-[340px]
                bg-white/95
                backdrop-blur-xl
                p-8
                shadow-[0_0_50px_rgba(0,0,0,0.15)]
              "
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="
                  mb-10
                  text-4xl
                  text-[#465A45]
                  transition-transform
                  duration-300
                  hover:rotate-90
                "
              >
                ✕
              </button>

              <motion.div
                variants={drawerContainerVariants}
                initial="hidden"
                animate="visible"
                className="mt-6 flex flex-col gap-10"
              >
                {drawerLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    variants={drawerItemVariants}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="
                      text-[28px]
                      font-bold
                      text-[#465A45]
                      transition-transform
                      duration-300
                      hover:translate-x-2
                    "
                  >
                    {link.label}
                  </motion.a>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
                className="mt-12 border-t border-[#D8E2D1] pt-8"
              >
                <p className="mb-3 text-sm uppercase tracking-[3px] text-[#8FA989]">
                  Заказать кейтеринг
                </p>

                <a
                  href="tel:+79132204383"
                  className="
                    block
                    text-[24px]
                    font-bold
                    text-[#465A45]
                  "
                >
                  8-913-220-43-83
                </a>

                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="
                    mt-6
                    w-full
                    rounded-full
                    bg-[#B5C3A9]
                    py-4
                    text-lg
                    font-bold
                    text-white
                    transition-transform
                    duration-300
                    hover:scale-105
                    active:scale-95
                  "
                >
                  СДЕЛАТЬ ЗАКАЗ
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <OrderModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
