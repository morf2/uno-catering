"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const menuItems = [
  {
    title: "Фуршетные закуски",
    image: "/images/menu-1.png",
    link: "/menu/canapes",
  },
  {
    title: "Холодные закуски",
    image: "/images/menu-2.png",
    link: "/menu/cold-snacks",
  },
  {
    title: "Салаты",
    image: "/images/menu-3.png",
    link: "/menu/salads",
  },
  {
    title: "Индивидуальное основное блюдо",
    image: "/images/menu-4.png",
    link: "/menu/main-course",
  },
  {
    title: "Горячие блюда на общий стол",
    image: "/images/menu-5.png",
    link: "/menu/hot-dishes",
  },
  {
    title: "Детское меню",
    image: "/images/menu-6.png",
    link: "/menu/kids",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="mx-auto max-w-[1440px] px-6 py-[120px]">
      <h2 className="text-center text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]">
        МЕНЮ
      </h2>

      {/* Десктопная сетка (от 769px) */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-16">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
          >
            <Link href={item.link}>
              <div className="cursor-pointer">
                <div className="overflow-hidden rounded-[40px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={420}
                    height={240}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="
                      h-[240px]
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      hover:scale-110
                    "
                  />
                </div>

                <h3
                  className="
                    mt-4
                    text-center
                    text-[18px] md:text-[22px]
                    font-bold
                    leading-[110%]
                    text-[#465A45]
                  "
                >
                  {item.title}
                </h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Мобильный слайдер (до 768px) */}
      <div className="md:hidden mt-16">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={30}
          className="menu-swiper"
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
          }}
        >
          {menuItems.map((item, index) => (
            <SwiperSlide key={item.title}>
              <motion.div
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
              >
                <Link href={item.link}>
                  <div className="cursor-pointer">
                    <div className="overflow-hidden rounded-[40px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={420}
                        height={240}
                        sizes="100vw"
                        className="
                          h-[240px]
                          w-full
                          object-cover
                          transition-transform
                          duration-500
                          hover:scale-110
                        "
                      />
                    </div>

                    <h3
                      className="
                        mt-4
                        text-center
                        text-[18px]
                        font-bold
                        leading-[110%]
                        text-[#465A45]
                      "
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}