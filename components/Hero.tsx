"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import OrderModal from "./OrderModal";

const EASE = [0.22, 1, 0.36, 1] as const;

// Плотный кластер для десктопа — позиции/размеры в % от контейнера,
// чтобы композиция плавно масштабировалась от ноутбука до 4K.
const desktopPlates = [
  { src: "/images/hero-1.png", top: "0%", left: "6%", width: "54%", rotate: -7 },
  { src: "/images/hero-2.png", top: "13%", left: "48%", width: "54%", rotate: 5 },
  { src: "/images/hero-3.png", top: "45%", left: "0%", width: "54%", rotate: 4 },
  { src: "/images/hero-4.png", top: "62%", left: "46%", width: "54%", rotate: -5 },
];

const mobilePlates = [
  { src: "/images/hero-1.png", top: "0%", left: "0%", width: "72%", rotate: -5, z: 1 },
  { src: "/images/hero-2.png", top: "26%", left: "32%", width: "64%", rotate: 4, z: 2 },
];

// Убирает застрявший inline `filter` после завершения анимации входа —
// activный CSS-фильтр (даже blur(0px)) в паре с rotate/scale заставляет
// браузер растеризовать слой через compositing, что визуально размывает фото.
// Сама анимация (тайминг, blur-in) не меняется — только очистка после её окончания.
function clearFilterOnComplete(node: HTMLDivElement | null) {
  if (node) node.style.filter = "";
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopPlateRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobilePlateRefs = useRef<Array<HTMLDivElement | null>>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 45, damping: 16, mass: 0.6 });
  const parallaxY = useSpring(rawY, { stiffness: 45, damping: 16, mass: 0.6 });
  const tiltX = useTransform(parallaxY, [-36, 36], [5, -5]);
  const tiltY = useTransform(parallaxX, [-36, 36], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * 36);
    rawY.set(relY * 36);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <>
      <section
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hero-section relative min-h-screen overflow-hidden pt-[220px]"
      >
      <div className="hero-content-wrap relative z-10 mx-auto max-w-[1440px] px-6 md:px-8">
        {/* Текстовая колонка */}
        <div className="hero-content max-w-[650px]">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, x: -90, filter: "blur(14px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE }}
            className="hero-title leading-[0.95]"
          >
            <span className="block text-[96px] font-bold text-[#465A45]">
              ЛУЧШИЙ
            </span>
            <span className="block text-[96px] font-bold text-[#465A45]">
              КЕЙТЕРИНГ
            </span>
            <span className="block text-[96px] font-bold text-[#AFC0A3]">
              В КРАЕ
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="hero-subtitle mt-8 text-[24px] font-normal text-[#5F6D5A]"
          >
            Ресторан там, где вы
          </motion.p>

          <motion.button
            type="button"
            onClick={() => setIsOrderModalOpen(true)}
            aria-haspopup="dialog"
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="hero-button
              mt-12
              h-[76px]
              w-[240px]
              rounded-full
              border-[3px]
              border-[#8FA989]
              text-[22px]
              font-bold
              text-[#8FA989]
              transition-colors"
          >
            РАССЧИТАТЬ
            <br />
            СТОИМОСТЬ
          </motion.button>
        </div>

        {/* Мобильная/планшетная композиция — дуэт крупных фото */}
        <div className="hero-images-mobile relative mt-14 mx-auto w-full max-w-[440px] aspect-[4/3] xl:hidden">
          {mobilePlates.map((plate, index) => (
            <motion.div
              key={plate.src}
              ref={(node) => {
                mobilePlateRefs.current[index] = node;
              }}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.82, y: 50, rotate: plate.rotate * 2.2, filter: "blur(10px)" }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0, rotate: plate.rotate, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: index * 0.16, ease: EASE }}
              onAnimationComplete={() => clearFilterOnComplete(mobilePlateRefs.current[index])}
              className="absolute"
              style={{ top: plate.top, left: plate.left, width: plate.width, zIndex: plate.z }}
            >
              <Image
                src={plate.src}
                alt="Блюдо от UNO Catering"
                width={339}
                height={226}
                quality={95}
                sizes="(max-width: 1279px) 70vw, 0px"
                className="h-auto w-full rounded-[32px] shadow-[0_18px_30px_-14px_rgba(70,90,69,0.45)]"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Десктопный кластер — почти на весь правый край экрана */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          rotateX: tiltX,
          rotateY: tiltY,
          width: "clamp(680px,46vw,900px)",
          height: "clamp(600px,42vw,780px)",
        }}
        className="hero-images pointer-events-none absolute right-[1vw] top-[150px] z-[1] hidden [perspective:1400px] xl:block"
      >
        {desktopPlates.map((plate, index) => (
          <motion.div
            key={plate.src}
            ref={(node) => {
              desktopPlateRefs.current[index] = node;
            }}
            initial={
              reduceMotion
                ? false
                : { x: 200, opacity: 0, scale: 0.78, rotate: plate.rotate * 2.4, filter: "blur(10px)" }
            }
            animate={{ x: 0, opacity: 1, scale: 1, rotate: plate.rotate, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay: 0.25 + index * 0.16,
              ease: EASE,
            }}
            onAnimationComplete={() => clearFilterOnComplete(desktopPlateRefs.current[index])}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            className="pointer-events-auto absolute cursor-pointer"
            style={{ top: plate.top, left: plate.left, width: plate.width }}
          >
            <Image
              src={plate.src}
              alt="Блюдо от UNO Catering"
              width={339}
              height={226}
              quality={95}
              sizes="(min-width: 1280px) 486px, 0px"
              className="h-auto w-full rounded-[36px] shadow-[0_22px_38px_-16px_rgba(70,90,69,0.5)] transition-shadow duration-500 hover:shadow-[0_30px_48px_-16px_rgba(70,90,69,0.55)]"
            />
          </motion.div>
        ))}
      </motion.div>

      </section>

      <OrderModal
        open={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </>
  );
}
