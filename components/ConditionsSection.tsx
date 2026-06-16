import Image from "next/image";

export default function ConditionsSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-[60px] py-[120px]">
      {/* Заголовок с отступом вниз 40px */}
      <h2 className="text-center text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45] mb-[40px]">
        УСЛОВИЯ
      </h2>

      <div className="conditions-wrapper flex items-start justify-center gap-[170px]">
        {/* Фото */}
        <div className="conditions-image w-[350px] flex-shrink-0">
          <Image
            src="/images/chef.png"
            alt="Шеф-повар"
            width={350}
            height={520}
            className="rounded-[48px] object-cover"
          />
        </div>

        {/* Текст */}
        <div
          className="
            conditions-text
            mt-[40px]
            max-w-[487px]
            text-[#465A45]
            text-[24px]
            leading-[115%]
            tracking-[-0.04em]
          "
        >
          <p className="mb-8">
            Мы принципиально{ " " }
            <span className="font-bold">не включаем</span>{ " " }
            сервисный сбор
          </p>

          <p className="mb-8">
            Аренда посуды и фуршетной линии{ " " }
            <span className="font-bold">не оплачивается дополнительно.</span>
          </p>

          <p className="mb-8">
            <span className="font-bold">Дополнительное оборудование</span>
            <br />
            (мобильная гриль-зона, бар и др.) обсуждается индивидуально в
            зависимости от локации и задач мероприятия.
          </p>

          <p>
            <span className="font-bold">Личное кураторство:</span>{ " " }
            Сергей Тернов лично обслуживает и курирует свадебный банкет,
            контролируя подачу блюд, работу команды и качество сервиса.
          </p>
        </div>
      </div>
    </section>
  );
}