"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type OrderModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function OrderModal({
  open,
  onClose,
}: OrderModalProps) {
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/25
            backdrop-blur-sm
          "
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              w-[90vw]
              max-w-[620px]
              rounded-[32px]
              bg-gradient-to-r from-[#85A182] to-[#313B30]
              px-8
              py-10
              text-center
              text-white
              shadow-2xl
            "
          >
            {/* Крестик */}
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="
                absolute
                right-6
                top-4
                text-[32px]
                font-light
                text-white
                transition-transform
                duration-300
                hover:rotate-90
              "
            >
              ×
            </button>

            {/* Заголовок */}
            <h2
              id="order-modal-title"
              className="text-[36px] md:text-[52px] font-bold leading-none"
            >
              Хочешь сделать заказ?
            </h2>

            {/* Телефон */}
            <a
              href="tel:+79132204383"
              className="
                mt-14
                block
                text-[34px] md:text-[54px]
                font-bold
                transition-opacity
                duration-300
                hover:opacity-80
              "
            >
              8-913-220-43-83
            </a>

            {/* Текст */}
            <p className="mt-14 text-[22px] md:text-[34px] font-bold leading-tight">
              ЗВОНИ И ПИШИ В MAX
              <br />
              ПО НОМЕРУ
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
