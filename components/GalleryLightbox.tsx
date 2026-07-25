"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1] as const;

type LightboxImage = { src: string; alt: string };

type GalleryLightboxProps = {
  image: LightboxImage | null;
  onClose: () => void;
};

// Только Desktop (xl:flex) — на мобильных/планшетах просмотрщик не рендерится,
// поведение галереи там остаётся прежним (свайп-лента без увеличения).
export default function GalleryLightbox({ image, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    if (!image) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[999] hidden items-center justify-center bg-[#161B15]/85 xl:flex"
        >
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease: EASE }}
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="absolute right-10 top-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <FaTimes size={18} />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] max-w-[85vw] overflow-hidden rounded-[24px] shadow-[0_50px_110px_rgba(0,0,0,0.55)]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1400}
              height={1750}
              quality={95}
              sizes="85vw"
              className="h-auto max-h-[85vh] w-auto max-w-[85vw] object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
