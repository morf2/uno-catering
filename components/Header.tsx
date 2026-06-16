"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import OrderModal from "./OrderModal";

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
          <a href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="UNO Caffe"
              width={scrolled ? 60 : 88}
              height={scrolled ? 60 : 88}
              priority
              style={{ width: "auto", height: "auto" }}
            />
          </a>

          <nav className="desktop-menu items-center gap-8">
            <a href="#about" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition hover:opacity-70">
              О НАС
            </a>
            <a href="#packages" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition hover:opacity-70">
              ПАКЕТЫ
            </a>
            <a href="#menu" className="text-[18px] xl:text-[22px] font-bold text-[#465A45] transition hover:opacity-70">
              МЕНЮ
            </a>
          </nav>

          <button
            onClick={() => setIsModalOpen(true)}
            className="desktop-order-btn rounded-full bg-[#B5C3A9] px-6 xl:px-8 py-3 xl:py-4 text-[16px] xl:text-[18px] font-bold text-white shadow-[0_8px_25px_rgba(181,195,169,0.45)] transition-all hover:scale-105"
          >
            СДЕЛАТЬ ЗАКАЗ
          </button>

          <button
            className="mobile-burger"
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

    {menuOpen && (
  <div
    className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-sm"
    onClick={() => setMenuOpen(false)}
  >
    <div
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
          transition
          hover:rotate-90
        "
      >
        ✕
      </button>

      <div className="mt-6 flex flex-col gap-10">
        <a
          href="#about"
          onClick={() => setMenuOpen(false)}
          className="
            text-[28px]
            font-bold
            text-[#465A45]
            transition-all
            hover:translate-x-2
          "
        >
          О НАС
        </a>

        <a
          href="#packages"
          onClick={() => setMenuOpen(false)}
          className="
            text-[28px]
            font-bold
            text-[#465A45]
            transition-all
            hover:translate-x-2
          "
        >
          ПАКЕТЫ
        </a>

        <a
          href="#menu"
          onClick={() => setMenuOpen(false)}
          className="
            text-[28px]
            font-bold
            text-[#465A45]
            transition-all
            hover:translate-x-2
          "
        >
          МЕНЮ
        </a>
      </div>

      <div className="mt-12 border-t border-[#D8E2D1] pt-8">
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
            transition-all
            hover:scale-105
          "
        >
          СДЕЛАТЬ ЗАКАЗ
        </button>
      </div>
    </div>
  </div>
)}
      <OrderModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}