<script setup lang="ts">
import { ArrowUpRight, MapPin, Phone } from 'lucide-vue-next'

useSeoMeta({
  title: 'Topchist Detailing — детейлинг в Москве | Концепт GRISK.DEV',
  description: 'Концепция сайта Topchist Detailing: химчистка салона, полировка кузова и уход за автомобилем.',
})

const services = [
  { number: '01', title: 'Автохимчистка', description: 'Комплексная химчистка салона автомобиля.', price: '14 990 ₽', category: 'Салон' },
  { number: '02', title: 'Полировка детали автомобиля', description: 'Локальная полировка отдельного элемента кузова.', price: '1 990 ₽', category: 'Кузов' },
  { number: '03', title: 'Удаление запахов', description: 'Обработка салона для устранения неприятных запахов.', price: '5 000 ₽', category: 'Салон' },
  { number: '04', title: 'Химчистка кожаных сидений', description: 'Очистка и уход за кожаной обивкой сидений.', price: '4 990 ₽', category: 'Салон' },
  { number: '05', title: 'Химчистка салона авто', description: 'Комплексная химчистка интерьера автомобиля.', price: '14 990 ₽', category: 'Салон' },
  { number: '06', title: 'Полировка кузова', description: 'Полировка кузова автомобиля.', price: '15 990 ₽', category: 'Кузов' },
  { number: '07', title: 'Детейлинг автомобиля', description: 'Комплексный уход за автомобилем.', price: '9 990 ₽', category: 'Комплекс' },
  { number: '08', title: 'Антидождь', description: 'Обработка стёкол составом «антидождь».', price: '2 000 ₽', category: 'Защита' },
]

const steps = [
  'Обсуждаем задачу по телефону. Можно заранее отправить фотографии автомобиля.',
  'Согласуем состав работ, ориентировочную стоимость и удобное время.',
  'Вы привозите автомобиль в студию.',
  'После завершения мастер сообщает о готовности автомобиля.',
]
</script>

<template>
  <main class="min-h-screen bg-[#f7f7f7] text-[#20211f]">
    <header class="border-b border-[#dddddd]">
      <div class="mx-auto flex min-h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <a href="#" class="text-[20px] font-semibold tracking-[-0.07em]">topchist<span class="text-[#555555]">.</span></a>
        <nav class="hidden items-center gap-8 text-[12px] text-[#555650] md:flex">
          <a href="#services" class="hover:text-[#20211f]">Услуги</a>
          <a href="#works" class="hover:text-[#20211f]">Работы</a><a href="#training" class="hover:text-[#20211f]">Обучение</a><a href="#reviews" class="hover:text-[#20211f]">Отзывы</a><a href="#about" class="hover:text-[#20211f]">О студии</a>
          <a href="#contacts" class="hover:text-[#20211f]">Контакты</a>
        </nav>
        <a href="tel:+79269099445" class="inline-flex items-center gap-2 border border-[#20211f] bg-white px-4 py-3 text-[12px] font-medium text-[#20211f] transition hover:bg-[#eeeeee]" style="color: #20211f !important;">
          Позвонить <Phone :size="13" />
        </a>
      </div>
    </header>

    <section class="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
      <div>
        <p class="mb-6 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Детейлинг-студия · Москва</p>
        <h1 class="max-w-[620px] text-[clamp(2.8rem,5.6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.075em]">Уход за автомобилем. Без лишнего.</h1>
        <p class="mt-7 max-w-[470px] text-[15px] leading-7 text-[#66675f]">Химчистка салона, полировка кузова и подготовка автомобиля к продаже. Сначала обсуждаем задачу и состояние машины, затем согласуем работы.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#services" class="inline-flex items-center gap-3 border border-[#222222] bg-[#eeeeee] px-5 py-4 text-[12px] font-medium text-[#20211f] transition hover:bg-white" style="color: #20211f !important;">Посмотреть услуги <ArrowUpRight :size="15" /></a>
          <a href="#contacts" class="inline-flex items-center gap-3 border border-[#c8c8c8] bg-white px-5 py-4 text-[12px] font-medium text-[#20211f] transition hover:border-[#20211f]" style="color: #20211f !important;">Контакты</a>
        </div>
        <div class="mt-12 border-t border-[#dddddd] pt-5 text-[12px] text-[#77786f]">
          Сигнальный проезд, 18 · Москва
        </div>
      </div>
      <div class="relative">
        <img
          src="https://avatars.mds.yandex.net/get-altay/4437253/2a0000017ae4951d765a6cdfe72ba2dd4ccf/XXL_height"
          alt="Здание, в котором находится Topchist Detailing"
          class="block aspect-[5/4] w-full object-cover"
        />
        <p class="mt-2 text-[10px] text-[#85867e]">Расположение студии · Сигнальный проезд, 18</p>
      </div>
    </section>

    <section id="services" class="border-y border-[#dddddd] bg-[#eeeeee]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Услуги и стоимость</p>
            <h2 class="text-4xl font-medium tracking-[-0.065em] md:text-5xl">Выберите нужный уход</h2>
          </div>
          <p class="max-w-[360px] text-[13px] leading-6 text-[#707168]">Цены указаны по прайсу студии. Итоговую стоимость и объём работ лучше уточнить перед визитом.</p>
        </div>

        <div class="mb-6 flex flex-wrap gap-2 text-[11px]">
          <span class="border border-[#c8c8c8] bg-[#f7f7f7] px-3 py-2 text-[#555650]">Все услуги · 08</span>
          <span class="border border-[#c8c8c8] px-3 py-2 text-[#77786f]">Салон</span>
          <span class="border border-[#c8c8c8] px-3 py-2 text-[#77786f]">Кузов</span>
          <span class="border border-[#c8c8c8] px-3 py-2 text-[#77786f]">Защита</span>
        </div>

        <div class="grid gap-px border border-[#d5d5d5] bg-[#d5d5d5] sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="service in services" :key="service.number" class="group flex min-h-[245px] flex-col bg-[#f7f7f7] p-5 transition-colors hover:bg-white md:p-6">
            <div class="flex items-center justify-between">
              <span class="text-[10px] tracking-[0.12em] text-[#85867e]">{{ service.number }}</span>
              <span class="text-[10px] text-[#555555]">{{ service.category }}</span>
            </div>
            <div class="mt-10">
              <h3 class="max-w-[230px] text-[19px] font-medium leading-[1.12] tracking-[-0.045em]">{{ service.title }}</h3>
              <p class="mt-3 min-h-[54px] text-[12px] leading-5 text-[#77786f]">{{ service.description }}</p>
            </div>
            <div class="mt-auto flex items-end justify-between gap-3 border-t border-[#e2e2e2] pt-4">
              <span class="text-[17px] font-semibold tracking-[-0.04em]">{{ service.price }}</span>
              <a href="#contacts" :aria-label="'Уточнить стоимость услуги: ' + service.title" class="grid size-8 place-items-center rounded-full border border-[#c8c8c8] bg-white text-[#20211f] transition group-hover:border-[#888888] group-hover:bg-[#eeeeee]" style="color: #20211f !important;"><ArrowUpRight :size="15" /></a>
            </div>
          </article>
        </div>
        <p class="mt-4 text-[10px] leading-5 text-[#85867e]">Информация и цены перенесены из публичного каталога студии. Условия и актуальность прайса необходимо подтвердить у Topchist.</p>
      </div>
    </section>

    <section id="works" class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-24">
      <div class="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Примеры работ</p>
          <h2 class="text-4xl font-medium tracking-[-0.065em] md:text-5xl">Результат виден на фото</h2>
        </div>
        <a href="https://yandex.com/maps/org/topchist_deteyling/11824109301/gallery/?ll=37.604196%2C55.851925&z=13" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[12px] text-[#555650] underline underline-offset-4 hover:text-[#555555]">Вся галерея на Яндекс Картах <ArrowUpRight :size="13" /></a>
      </div>

      <div class="grid gap-8 md:grid-cols-2">
        <article class="min-w-0">
          <div class="grid grid-cols-2 gap-2">
            <img src="https://avatars.mds.yandex.net/get-ydo/11374192/2a0000018e77952057571be48b70275f84a3/diploma" alt="Химчистка тканевых сидений — до и после" class="aspect-[4/5] h-full w-full object-cover" loading="lazy" />
            <img src="https://avatars.mds.yandex.net/get-ydo/5575550/2a000001882e054e497c0983140148b999ed/diploma" alt="Очистка светлых кожаных сидений — до и после" class="aspect-[4/5] h-full w-full object-cover" loading="lazy" />
          </div>
          <div class="mt-4 flex items-start justify-between gap-4">
            <div><h3 class="text-[20px] font-medium tracking-[-0.04em]">Химчистка салона</h3><p class="mt-2 max-w-[420px] text-[12px] leading-5 text-[#77786f]">Примеры очистки тканевой обивки и светлой кожи. Фотографии до и после из портфолио студии.</p></div>
            <span class="shrink-0 text-[10px] text-[#85867e]">01 / 02</span>
          </div>
        </article>

        <article class="min-w-0">
          <div class="grid grid-cols-2 gap-2">
            <img src="https://avatars.mds.yandex.net/get-ydo/4450025/2a0000017c29302cd24e16effe223dcdc8e1/diploma" alt="Полировка кузовной детали — до и после" class="aspect-[4/5] h-full w-full object-cover" loading="lazy" />
            <img src="https://avatars.mds.yandex.net/get-ydo/11374192/2a00000192b8fa273e287127b109740c664c/diploma" alt="Очистка кожаного сиденья — до и после" class="aspect-[4/5] h-full w-full object-cover" loading="lazy" />
          </div>
          <div class="mt-4 flex items-start justify-between gap-4">
            <div><h3 class="text-[20px] font-medium tracking-[-0.04em]">Полировка и уход за кожей</h3><p class="mt-2 max-w-[420px] text-[12px] leading-5 text-[#77786f]">Локальная работа с лакокрасочным покрытием и восстановление чистоты кожаной обивки.</p></div>
            <span class="shrink-0 text-[10px] text-[#85867e]">03 / 04</span>
          </div>
        </article>
      </div>
      <p class="mt-8 border-t border-[#dddddd] pt-4 text-[10px] leading-5 text-[#85867e]">Фотографии опубликованы в профиле Topchist Detailing на Яндекс Исполнителях. Перед публикацией коммерческого сайта рекомендуем согласовать использование материалов с владельцем.</p>
    </section>

    <section id="training" class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Профессиональное обучение</p>
          <h2 class="max-w-[420px] text-4xl font-medium leading-[1.02] tracking-[-0.065em] md:text-5xl">Знания, которые стоят за работой.</h2>
          <p class="mt-5 max-w-[360px] text-[13px] leading-6 text-[#707168]">Евгений Морозов, руководитель проекта TopChist, проходил профильное обучение по профессиональной чистке и уходу за текстилем.</p>
        </div>

        <div class="border-t border-[#dddddd]">
          <article class="grid gap-2 border-b border-[#dddddd] py-5 sm:grid-cols-[100px_1fr_auto] sm:items-start sm:gap-5">
            <span class="text-[11px] text-[#85867e]">Март 2018</span>
            <div>
              <h3 class="text-[16px] font-medium">Конференция «Академия клининга KIEHL»</h3>
              <p class="mt-2 text-[12px] leading-5 text-[#77786f]">«Новинки от компании KIEHL. Защита, пропитка текстильных изделий».</p>
            </div>
            <span class="text-[10px] text-[#555555]">KIEHL</span>
          </article>
          <article class="grid gap-2 border-b border-[#dddddd] py-5 sm:grid-cols-[100px_1fr_auto] sm:items-start sm:gap-5">
            <span class="text-[11px] text-[#85867e]">10 июня 2020</span>
            <div>
              <h3 class="text-[16px] font-medium">Основы профессиональной чистки ковровых покрытий</h3>
              <p class="mt-2 text-[12px] leading-5 text-[#77786f]">Семинар центра профессиональной подготовки специалистов по обслуживанию помещений.</p>
            </div>
            <span class="text-[10px] text-[#555555]">Taras Dudar</span>
          </article>
          <article class="grid gap-2 border-b border-[#dddddd] py-5 sm:grid-cols-[100px_1fr_auto] sm:items-start sm:gap-5">
            <span class="text-[11px] text-[#85867e]">10 августа 2020</span>
            <div>
              <h3 class="text-[16px] font-medium">Профессиональная чистка мягкой мебели и матрасов</h3>
              <p class="mt-2 text-[12px] leading-5 text-[#77786f]">Профильный семинар по чистке мягкой мебели и матрасов.</p>
            </div>
            <span class="text-[10px] text-[#555555]">Taras Dudar</span>
          </article>
          <article class="grid gap-2 border-b border-[#dddddd] py-5 sm:grid-cols-[100px_1fr_auto] sm:items-start sm:gap-5">
            <span class="text-[11px] text-[#85867e]">20 августа 2020</span>
            <div>
              <h3 class="text-[16px] font-medium">Нюансы удаления сложных пятен с текстильных покрытий</h3>
              <p class="mt-2 text-[12px] leading-5 text-[#77786f]">Семинар по работе со сложными загрязнениями текстильных покрытий.</p>
            </div>
            <span class="text-[10px] text-[#555555]">Taras Dudar</span>
          </article>
          <p class="pt-4 text-[10px] leading-5 text-[#85867e]">Сведения приведены по предоставленным сертификатам. Сертификаты подтверждают участие в конференции и семинарах, а не государственную квалификацию.</p>
        </div>
      </div>
    </section>

    <section id="reviews" class="border-y border-[#dddddd] bg-[#eeeeee]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Отзывы клиентов</p>
            <h2 class="text-4xl font-medium tracking-[-0.065em] md:text-5xl">Мнение клиентов</h2>
          </div>
          <div class="md:text-right">
            <p class="text-3xl font-medium leading-none tracking-[-0.06em]">51 отзыв</p>
            <p class="mt-2 text-[11px] text-[#77786f]">Яндекс Карты</p>
          </div>
        </div>

        <article class="mt-9 max-w-[760px] border border-[#d5d5d5] bg-[#f7f7f7] p-6 md:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[15px] font-semibold">Наталья Чернышева</p>
              <p class="mt-1 text-[11px] text-[#85867e]">Знаток города 5 уровня</p>
            </div>
            <span class="shrink-0 text-[13px] tracking-[0.1em] text-[#777777]" aria-label="5 звёзд">★★★★★</span>
          </div>
          <p class="mt-5 text-[14px] leading-7 text-[#45463f]">«Заказывала химчистку салона с разбором — случай был очень тяжёлый: в салоне скопились сильные и въевшиеся загрязнения, слой песка, а ещё остались масляные следы после неаккуратного ремонта. Честно говоря, не верила, что получится убрать всё без…»</p>
          <div class="mt-6 flex items-center justify-between border-t border-[#e2e2e2] pt-4">
            <span class="text-[11px] text-[#85867e]">20 сентября · Яндекс Карты</span>
            <a href="https://yandex.com/maps/org/topchist_deteyling/11824109301/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[11px] font-medium text-[#20211f] underline underline-offset-4 hover:text-[#555555]">Открыть оригинал <ArrowUpRight :size="13" /></a>
          </div>
        </article>

        <article class="mt-4 max-w-[760px] border border-[#d5d5d5] bg-[#f7f7f7] p-6 md:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[15px] font-semibold">Илья</p>
              <p class="mt-1 text-[11px] text-[#85867e]">Знаток города 4 уровня</p>
            </div>
            <span class="shrink-0 text-[13px] tracking-[0.1em] text-[#777777]" aria-label="5 звёзд">★★★★★</span>
          </div>
          <p class="mt-5 text-[14px] leading-7 text-[#45463f]">«Привозил на химчистку ковролин салона олдскульного джипа. Пятнам много лет, салон светлый. Особенно иллюзий не питал, просто хотелось почище. Результат — мои рекомендации и благодарность. Чудеса бывают. Рекомендую на все 100% и место, и мастера Евгения. Удачи.»</p>
          <div class="mt-6 flex items-center justify-between border-t border-[#e2e2e2] pt-4">
            <span class="text-[11px] text-[#85867e]">22 октября 2025 · Яндекс Карты</span>
            <a href="https://yandex.com/maps/org/topchist_deteyling/11824109301/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[11px] font-medium text-[#20211f] underline underline-offset-4 hover:text-[#555555]">Открыть оригинал <ArrowUpRight :size="13" /></a>
          </div>
        </article>

        <p class="mt-5 max-w-[700px] text-[10px] leading-5 text-[#85867e]">Показаны два отзыва, текст которых сверен со скриншотами. Количество — 51 отзыв по предоставленному скриншоту; данные могут обновляться на Яндекс Картах.</p>
      </div>
    </section>

    <section id="about" class="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
      <div>
        <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#555555]">Как проходит работа</p>
        <h2 class="max-w-[420px] text-4xl font-medium leading-[1.02] tracking-[-0.065em] md:text-5xl">Понятно — от первого звонка до готового автомобиля.</h2>
      </div>
      <ol class="border-t border-[#dddddd]">
        <li v-for="(step, index) in steps" :key="step" class="grid grid-cols-[42px_1fr] gap-4 border-b border-[#dddddd] py-5">
          <span class="text-[11px] text-[#555555]">0{{ index + 1 }}</span>
          <p class="max-w-[570px] text-[14px] leading-6 text-[#555650]">{{ step }}</p>
        </li>
      </ol>
    </section>

    <section class="bg-[#20211f] text-[#f7f7f7]">
      <div class="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 md:grid-cols-[1fr_auto] md:items-end lg:px-8 lg:py-16">
        <div>
          <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#a3a3a3]">Topchist Detailing</p>
          <h2 class="max-w-[620px] text-4xl font-medium leading-[1.02] tracking-[-0.065em] md:text-5xl">Обсудим, что нужно вашему автомобилю?</h2>
          <p class="mt-5 max-w-[420px] text-[13px] leading-6 text-white/60">Позвоните мастеру и расскажите о задаче. При необходимости можно заранее отправить фотографии автомобиля.</p>
        </div>
        <a href="tel:+79269099445" class="inline-flex items-center gap-3 border border-white/40 bg-white px-6 py-4 text-[13px] font-medium text-[#20211f] transition hover:bg-[#eeeeee]" style="color: #20211f !important;">
          +7 926 909-94-45 <ArrowUpRight :size="15" />
        </a>
      </div>
    </section>

    <footer id="contacts" class="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 text-[12px] text-[#66675f] sm:grid-cols-3 lg:px-8">
      <div>
        <p class="text-[18px] font-semibold tracking-[-0.07em] text-[#20211f]">topchist.</p>
        <p class="mt-2">Детейлинг-студия</p>
      </div>
      <div>
        <p class="mb-2 text-[10px] uppercase tracking-[0.14em] text-[#92938b]">Адрес</p>
        <p>Москва, Сигнальный проезд, 18, этаж 6</p>
        <a href="https://yandex.com/maps/org/topchist_deteyling/11824109301/" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1 text-[#20211f] underline underline-offset-4">Открыть на карте <MapPin :size="12" /></a>
      </div>
      <div>
        <p class="mb-2 text-[10px] uppercase tracking-[0.14em] text-[#92938b]">Телефон</p>
        <a href="tel:+79269099445" class="text-[#20211f]">+7 926 909-94-45</a>
        <p class="mt-2 text-[10px] text-[#92938b]">Концепт сайта · GRISK.DEV</p>
      </div>
    </footer>
  </main>
</template>