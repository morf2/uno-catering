"use client";

type OrderModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function OrderModal({
  open,
  onClose,
}: OrderModalProps) {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/20
        backdrop-blur-sm
        animate-in
        fade-in
        duration-200
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          w-[620px]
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
          className="
            absolute
            right-6
            top-4
            text-[32px]
            font-light
            text-white
            transition
            hover:opacity-70
          "
        >
          ×
        </button>

        {/* Заголовок */}
        <h2 className="text-[52px] font-bold leading-none">
          Хочешь сделать заказ?
        </h2>

        {/* Телефон */}
        <a
          href="tel:+79132204383"
          className="
            mt-14
            block
            text-[54px]
            font-bold
            transition
            hover:opacity-80
          "
        >
          8-913-220-43-83
        </a>

        {/* Текст */}
        <p className="mt-14 text-[34px] font-bold leading-tight">
          ЗВОНИ И ПИШИ В MAX
          <br />
          ПО НОМЕРУ
        </p>
      </div>
    </div>
  );
}