"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import GalleryLightbox from "./GalleryLightbox";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_INTERVAL = 4800;

const galleryItems = [
  {
    image: "/images/event-canapes.jpg",
    caption: "Авторская подача",
    quote: "Вкус и подача становятся частью атмосферы события.",
  },
  {
    image: "/images/event-buffet.jpg",
    caption: "Фуршетная линия",
    quote: "Продумываем пространство, сервировку и каждую деталь подачи.",
  },
  {
    image: "/images/event-team.jpg",
    caption: "Команда на площадке",
    quote: "Сервис начинается задолго до прихода первого гостя.",
  },
  {
    image: "/images/event-service.jpg",
    caption: "Внимание к деталям",
    quote: "Команда рядом, чтобы праздник проходил легко.",
  },
  {
    image: "/images/event-atmosphere.jpg",
    caption: "Атмосфера вечера",
    quote: "Создаём не только меню, но и настроение события.",
  },
  { image: "/images/hero-1.png", caption: "Фуршетная подача", quote: "Мы создаём. Вы отдыхаете. Просто приезжайте." },
  { image: "/images/hero-2.png", caption: "Авторская закуска", quote: "Всё уже готово. Вам остаётся только наслаждаться." },
  { image: "/images/hero-3.png", caption: "Сервировка стола", quote: "Пока мы работаем — вы отдыхаете. Просто приезжайте." },
  { image: "/images/hero-4.png", caption: "Десерт шефа", quote: "Каждая деталь — на нас. Ваше дело — наслаждаться." },
  { image: "/images/menu-1.png", caption: "Канапе и закуски", quote: "Мы берём на себя всё. Вы просто приезжаете." },
  { image: "/images/menu-2.png", caption: "Холодная линия", quote: "Ресторан вашей мечты. Без хлопот. Просто отдыхайте." },
  { image: "/images/menu-3.png", caption: "Летний салат", quote: "От меню до атмосферы — всё под контролем. Наслаждайтесь вечером." },
  { image: "/images/menu-4.png", caption: "Основное блюдо", quote: "Мы превращаем идеи в праздник. Вы просто приезжаете." },
  { image: "/images/menu-5.png", caption: "Гриль на столе", quote: "Организация — наша забота. Отдых — ваш." },
  { image: "/images/menu-6.png", caption: "Детское меню", quote: "Мы создаём впечатления. Вы собираете воспоминания." },
];

const FAN_ROTATIONS = [-14, -9, -4, 2, 8, -11, -5, 1, 7, 13];

type CardCustom = {
  rotation: number;
  restY: number;
  isHovered: boolean;
  anyHovered: boolean;
  zIndex: number;
  reduceMotion: boolean;
};

const fanContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: (c: CardCustom) =>
    c.reduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          scale: 0.72,
          rotate: c.rotation * 1.35,
          y: c.restY + 42,
          filter: "blur(3px)",
        },
  visible: (c: CardCustom) => ({
    opacity: 1,
    scale: c.isHovered ? 1.22 : c.anyHovered ? 0.93 : 1,
    rotate: c.isHovered ? 0 : c.rotation,
    y: c.isHovered ? c.restY - 34 : c.restY,
    zIndex: c.zIndex,
    filter: "blur(0px)",
  }),
};

export default function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [isStripHovering, setIsStripHovering] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const reduceMotion = useReducedMotion();

  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollEndTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToIndex = useCallback((index: number) => {
    const container = mobileScrollRef.current;
    const item = mobileItemRefs.current[index];
    if (!container || !item) return;
    const targetLeft = item.offsetLeft - (container.clientWidth - item.offsetWidth) / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  // Ручное переключение (стрелки/точки) — сразу двигает слайдер и
  // перезапускает таймер автопрокрутки.
  const goToIndex = useCallback(
    (index: number) => {
      const wrapped = (index + galleryItems.length) % galleryItems.length;
      setActiveQuoteIndex(wrapped);
      scrollToIndex(wrapped);
      setRestartKey((k) => k + 1);
    },
    [scrollToIndex]
  );

  const goPrev = useCallback(() => {
    setActiveQuoteIndex((current) => {
      const next = (current - 1 + galleryItems.length) % galleryItems.length;
      scrollToIndex(next);
      return next;
    });
    setRestartKey((k) => k + 1);
  }, [scrollToIndex]);

  const goNext = useCallback(() => {
    setActiveQuoteIndex((current) => {
      const next = (current + 1) % galleryItems.length;
      scrollToIndex(next);
      return next;
    });
    setRestartKey((k) => k + 1);
  }, [scrollToIndex]);

  // Считаем напрямую в обработчике scroll, БЕЗ requestAnimationFrame:
  // на мобильном Safari rAF нередко приостанавливается на время активного
  // тач-скролла, из-за чего индикаторы переставали переключаться при свайпе.
  const handleMobileScroll = useCallback(() => {
    const container = mobileScrollRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    mobileItemRefs.current.forEach((el, i) => {
      if (!el) return;
      const itemCenter = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(itemCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    setActiveQuoteIndex((current) => (current === closestIndex ? current : closestIndex));

    // Свайп/колесо — тоже "ручное" взаимодействие: перезапускаем автопрокрутку
    // один раз, когда скролл устаканится (а не на каждом промежуточном кадре).
    if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = setTimeout(() => {
      setRestartKey((k) => k + 1);
    }, 150);
  }, []);

  // Автопрокрутка мобильной/планшетной ленты: пауза при наведении курсора,
  // перезапуск таймера при любом ручном переключении (restartKey меняется
  // из goToIndex/goPrev/goNext/handleMobileScroll).
  useEffect(() => {
    if (isStripHovering) return;

    const id = setInterval(() => {
      setActiveQuoteIndex((current) => {
        const next = (current + 1) % galleryItems.length;
        scrollToIndex(next);
        return next;
      });
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(id);
  }, [isStripHovering, restartKey, scrollToIndex]);

  return (
    <section
      id="gallery"
      className="gallery-section mx-auto max-w-[1440px] px-6 py-[120px]"
    >
      <div className="text-center">
        <h2 className="text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]">
          ГАЛЕРЕЯ
        </h2>
        <p className="mt-6 text-[18px] md:text-[24px] xl:text-[28px] font-medium text-[#5E675B]">
          Мы создаём. Вы отдыхаете. Просто приезжайте.
        </p>
      </div>

      <div className="gallery-wrapper mt-14 md:mt-16 flex flex-col xl:flex-row items-center xl:items-stretch gap-10 xl:gap-10">
        {/* Веер карточек — десктоп (наведение) */}
        <motion.div
          variants={fanContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="gallery-fan hidden xl:flex flex-1 items-center justify-center min-h-[340px]"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {galleryItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const rotation = reduceMotion ? 0 : FAN_ROTATIONS[index % FAN_ROTATIONS.length];
            const restY = reduceMotion ? 0 : index % 2 === 0 ? -12 : 12;
            const custom: CardCustom = {
              rotation,
              restY,
              isHovered,
              anyHovered: hoveredIndex !== null,
              zIndex: isHovered ? 50 : index,
              reduceMotion: Boolean(reduceMotion),
            };

            return (
              <motion.div
                key={item.image}
                custom={custom}
                variants={cardVariants}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
                style={{ marginLeft: index === 0 ? 0 : -145 }}
                className="w-[200px]"
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  setActiveQuoteIndex(index);
                }}
              >
                <div
                  onClick={() => setLightboxImage({ src: item.image, alt: item.caption })}
                  className="group relative overflow-hidden rounded-[28px] cursor-pointer"
                >
                  <Image
                    src={item.image}
                    alt={item.caption}
                    width={280}
                    height={340}
                    className="h-[270px] w-full object-cover transition-[filter] duration-500"
                    style={{
                      filter: isHovered ? "saturate(1.12) brightness(1.03)" : "saturate(1) brightness(1)",
                    }}
                  />
                  <span className="gallery-card-sheen" aria-hidden="true" />
                </div>

                <motion.p
                  animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 text-center text-[15px] font-bold text-[#465A45]"
                >
                  {item.caption}
                </motion.p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Свайп-лента — мобильные и планшеты. Стрелки стоят рядом с карточкой,
            в боковых отступах, и не перекрывают фото. */}
        <div
          className="flex w-full items-center gap-2 sm:gap-3 xl:hidden"
          onMouseEnter={() => setIsStripHovering(true)}
          onMouseLeave={() => setIsStripHovering(false)}
        >
          <button
            onClick={goPrev}
            aria-label="Предыдущее фото"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[15px] text-[#465A45] shadow-[0_6px_16px_rgba(70,90,69,0.2)] transition-transform active:scale-90"
          >
            <FaChevronLeft />
          </button>

          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-x" }}
            className="gallery-mobile-scroll flex min-w-0 flex-1 gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.image}
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : (index % 3) * 0.08, ease: EASE }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                ref={(el) => {
                  mobileItemRefs.current[index] = el;
                }}
                className="relative snap-center shrink-0 w-[60vw] max-w-[300px] overflow-hidden rounded-[32px]"
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  width={380}
                  height={470}
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[20px] font-bold text-white">{item.caption}</p>
                  <p className="mt-2 text-[15px] leading-[135%] text-white/85">{item.quote}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={goNext}
            aria-label="Следующее фото"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[15px] text-[#465A45] shadow-[0_6px_16px_rgba(70,90,69,0.2)] transition-transform active:scale-90"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Точки-индикатор для мобильной ленты */}
        <div className="flex xl:hidden justify-center gap-2">
          {galleryItems.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              aria-label={galleryItems[index].caption}
              className={`h-[6px] rounded-full transition-all duration-300 ${
                activeQuoteIndex === index ? "w-6 bg-[#465A45]" : "w-[6px] bg-[#465A45]/25 hover:bg-[#465A45]/50"
              }`}
            />
          ))}
        </div>

        {/* Белая карточка с фразами — только десктоп */}
        <div
          className="
            gallery-quote-card
            hidden xl:flex
            w-[320px] shrink-0
            rounded-[40px] bg-white/90
            p-9
            flex-col
            gap-5
          "
        >
          <span className="text-[80px] leading-[0.6] font-bold text-[#A7BB9D]">
            {"“"}
          </span>

          <AnimatePresence mode="wait">
            <motion.p
              key={activeQuoteIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-[24px] leading-[140%] font-bold text-[#465A45]"
            >
              {galleryItems[activeQuoteIndex].quote}
            </motion.p>
          </AnimatePresence>

          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {galleryItems.map((item, index) => (
              <button
                key={item.image}
                onClick={() => setActiveQuoteIndex(index)}
                aria-label={item.caption}
                className={`h-[6px] rounded-full transition-all duration-300 ${
                  activeQuoteIndex === index ? "w-6 bg-[#8FA989]" : "w-[6px] bg-[#8FA989]/30 hover:bg-[#8FA989]/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <GalleryLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  );
}
