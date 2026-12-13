<script setup lang="ts">
import { ArrowUpRight, MapPin, Phone, Clock3, PawPrint } from 'lucide-vue-next'

useSeoMeta({
  title: 'ZOO BEAUTY — груминг-салон в Москве',
  description: 'Груминг собак и кошек на шоссе Энтузиастов, 13с4. Услуги, цены, фотографии работ и контакты ZOO BEAUTY.',
})

const services = [
  { title: 'Экспресс-линька корги', detail: '8 кг · Вычёс, мытьё, экспресс-линька', price: '3 800 ₽', group: 'Собаки' },
  { title: 'Вычёс кота', detail: '4 кг · Вычёс кота, кошки, экспресс-линька', price: '3 800 ₽', group: 'Кошки' },
  { title: 'Стрижка и вычёсывание шпица', detail: '5 кг · Стрижка и вычёсывание шпица, уход за шерстью, мытьё', price: '3 800 ₽', group: 'Собаки' },
  { title: 'Груминг мальтипу', detail: '5 кг · Стрижка собак и кошек, уход за домашними питомцами', price: '3 500 ₽', group: 'Собаки' },
  { title: 'Стрижка йорка', detail: '3 кг · Стрижка, гигиена, мытьё, уход за домашними питомцами', price: '3 000 ₽', group: 'Собаки' },
  { title: 'Комплекс для таксы', detail: '8 кг · Вычёс, стрижка, комплекс', price: '3 800 ₽', group: 'Собаки' },
]

const photos = [
  { src: 'https://avatars.mds.yandex.net/get-altay/16341471/2a0000019a58fba00d9308433e0eecadcd46/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16161139/2a0000019a58fdd868c597e74b889567fb78/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16480821/2a0000019a591dc540f36032cabfbfaf8d35/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/15394162/2a0000019a587ad9f67b6aee01e33fd950c1/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16503558/2a0000019a58600bc6b3fadf8f88bd603791/XXXL', alt: 'Новая фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16318204/2a0000019a58fdcebd4d6a8b3cd0d351df06/XXXL', alt: 'Новая фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16136444/2a0000019a58fdd3233d80c7feec9d043b16/XXXL', alt: 'Новая фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16413591/2a0000019a5879f1d9cbad965dad98c9c2ba/XXXL', alt: 'Новая фотография из галереи ZOO BEAUTY' },
]

const reviews = [
  {
    name: 'Екатерина',
    level: 'Знаток города 5 уровня',
    date: '18 сентября',
    text: 'Отличный салон! Приветливая хозяйка и прекрасный мастер Эльвира. Хорошо, быстро стригут. Мне нравится. Всем советую это место. Приходите, не пожалеете. Только обратите внимание, запись предварительная.',
  },
  {
    name: 'Аделина Жемалетдинова',
    level: 'Знаток города 5 уровня',
    date: '10 ноября 2025',
    text: 'Были с Джесси на полном комплексе, помыли подстригли 🥹 мы остались довольны мастер профи своего дела Рекомендую 👍🏻',
  },
]
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#fffdfd] text-[#171416]">
    <header class="border-b border-[#eee7ea]">
      <div class="mx-auto flex min-h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <a href="#" class="flex items-center gap-3" aria-label="ZOO BEAUTY — главная">
          <span class="grid size-10 place-items-center rounded-full bg-[#f7d8e6] text-[#c21863]"><PawPrint :size="20" /></span>
          <span class="text-[17px] font-black leading-none tracking-[-0.06em]">ZOO BEAUTY</span>
        </a>
        <nav class="hidden items-center gap-7 text-[12px] text-[#625960] md:flex">
          <a href="#services" class="transition hover:text-[#c21863]">Услуги</a>
          <a href="#works" class="transition hover:text-[#c21863]">Наши работы</a>
          <a href="#reviews" class="transition hover:text-[#c21863]">Отзывы</a>
          <a href="#contacts" class="transition hover:text-[#c21863]">Контакты</a>
        </nav>
        <a href="tel:+79852139986" class="inline-flex items-center gap-2 rounded-full bg-[#f4c6da] px-4 py-3 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#efa9c8]" style="color:#28131d !important">
          Позвонить <Phone :size="13" />
        </a>
      </div>
    </header>

    <section class="relative mx-auto grid max-w-[1240px] gap-10 px-5 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:px-8">
      <div class="relative z-10">
        <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f0dce5] bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a51b59]">
          <span class="size-1.5 rounded-full bg-[#df4f91]" /> Груминг-салон · Москва
        </p>
        <h1 class="max-w-[620px] text-[clamp(3.4rem,7vw,6.6rem)] font-semibold leading-[0.88] tracking-[-0.085em]">Красота<br />в каждой<br /><span class="text-[#d83d82]">детали.</span></h1>
        <p class="mt-7 max-w-[440px] text-[15px] leading-7 text-[#6e646b]">Груминг собак и кошек, уход за шерстью и гигиенические процедуры. Забота о питомце — в спокойной и внимательной атмосфере.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="tel:+79852139986" class="inline-flex items-center gap-3 rounded-full bg-[#efb5cf] px-6 py-4 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#e99fc1]" style="color:#28131d !important">Записаться по телефону <ArrowUpRight :size="15" /></a>
          <a href="#services" class="inline-flex items-center gap-3 rounded-full border border-[#ded4d9] bg-white px-6 py-4 text-[12px] font-semibold text-[#241d21] transition hover:border-[#d83d82]" style="color:#241d21 !important">Посмотреть услуги</a>
        </div>
        <div class="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#eee1e7] pt-5">
          <div><p class="text-[24px] font-semibold tracking-[-0.06em]">5,0</p><p class="mt-1 text-[10px] text-[#82767e]">100 оценок · Яндекс</p></div>
          <div><p class="text-[24px] font-semibold tracking-[-0.06em]">63</p><p class="mt-1 text-[10px] text-[#82767e]">отзыва</p></div>
          <div><p class="text-[24px] font-semibold tracking-[-0.06em]">10–20</p><p class="mt-1 text-[10px] text-[#82767e]">ежедневно</p></div>
        </div>
      </div>
      <div class="relative">
        <div class="absolute -right-10 -top-8 size-44 rounded-full bg-[#f8dce8] blur-2xl" />
        <div class="relative overflow-hidden rounded-[2rem] bg-[#f8e9ef]">
          <img :src="photos[0].src" :alt="photos[0].alt" class="aspect-[5/4] w-full object-cover" fetchpriority="high" />
        </div>
        <div class="absolute -bottom-5 left-5 rounded-2xl border border-[#f1e4e9] bg-white/95 px-5 py-4 shadow-sm backdrop-blur">
          <p class="text-[10px] uppercase tracking-[0.14em] text-[#a51b59]">ZOO BEAUTY</p>
          <p class="mt-1 text-[13px] font-semibold">Время для заботы о питомце</p>
        </div>
      </div>
    </section>

    <section id="services" class="border-y border-[#eee4e9] bg-[#fff7fa]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Услуги и стоимость</p>
            <h2 class="text-4xl font-semibold tracking-[-0.07em] md:text-5xl">Уход с вниманием</h2>
          </div>
          <p class="max-w-[360px] text-[12px] leading-6 text-[#756a71]">Цены приведены по опубликованному прайсу. Стоимость зависит от питомца и объёма ухода — детали лучше уточнить при записи.</p>
        </div>
        <div class="grid gap-3 md:grid-cols-2">
          <article v-for="(service, index) in services" :key="service.title" class="group flex min-h-[170px] flex-col justify-between rounded-2xl border border-[#eee1e7] bg-white p-5 transition hover:border-[#e6a2c0] md:p-6">
            <div class="flex items-start justify-between gap-4">
              <div>
                <span class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#bd3978]">{{ service.group }} · 0{{ index + 1 }}</span>
                <h3 class="mt-3 max-w-[380px] text-[18px] font-semibold leading-tight tracking-[-0.04em]">{{ service.title }}</h3>
                <p class="mt-2 text-[11px] leading-5 text-[#82767e]">{{ service.detail }}</p>
              </div>
              <span class="shrink-0 rounded-full bg-[#fff0f6] px-3 py-2 text-[12px] font-bold text-[#a51b59]">{{ service.price }}</span>
            </div>
            <a href="tel:+79852139986" class="mt-5 inline-flex w-fit items-center gap-2 text-[11px] font-semibold text-[#3b3036] underline decoration-[#e9b5cc] underline-offset-4 transition group-hover:text-[#bd3978]">Уточнить и записаться <ArrowUpRight :size="13" /></a>
          </article>
        </div>
        <p class="mt-5 text-[10px] leading-5 text-[#8b7e85]">Показаны позиции из предоставленного скриншота прайса. Полный перечень услуг и актуальные цены необходимо подтвердить у салона.</p>
      </div>
    </section>

    <section id="works" class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-24">
      <div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Фотографии салона</p>
          <h2 class="text-4xl font-semibold tracking-[-0.07em] md:text-5xl">Знакомьтесь, наши работы</h2>
        </div>
        <a href="https://yandex.ru/maps/org/zoo_byuti/220227715176/gallery/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[11px] font-semibold text-[#5b4b54] underline underline-offset-4">Галерея на Яндекс Картах <ArrowUpRight :size="13" /></a>
      </div>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <a v-for="(photo, index) in photos" :key="photo.src" :href="photo.src" target="_blank" rel="noopener noreferrer" class="group relative block overflow-hidden rounded-2xl bg-[#f5e8ee]" :class="index === 0 ? 'col-span-2 row-span-2' : ''">
          <img :src="photo.src" :alt="photo.alt" loading="lazy" class="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" />
          <span class="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-2 text-[10px] font-semibold text-[#2b2026] opacity-0 transition group-hover:opacity-100">Открыть фото ↗</span>
        </a>
      </div>
      <p class="mt-4 text-[10px] leading-5 text-[#8b7e85]">Фотографии взяты из галереи организации на Яндекс Картах. Перед запуском коммерческого сайта использование изображений следует согласовать с владельцем салона.</p>
    </section>

    <section id="reviews" class="border-y border-[#eee4e9] bg-[#fff7fa]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Отзывы клиентов</p><h2 class="text-4xl font-semibold tracking-[-0.07em] md:text-5xl">Хорошие слова о заботе</h2></div>
          <div class="md:text-right"><p class="text-3xl font-semibold tracking-[-0.06em]">5,0 <span class="text-[#e7a900]">★★★★★</span></p><p class="mt-1 text-[10px] text-[#82767e]">100 оценок · 63 отзыва на Яндекс Картах</p></div>
        </div>
        <div class="grid gap-3 md:grid-cols-2">
          <article v-for="review in reviews" :key="review.name" class="rounded-2xl border border-[#eee1e7] bg-white p-6 md:p-7">
            <div class="flex items-start justify-between gap-4"><div><h3 class="text-[14px] font-semibold">{{ review.name }}</h3><p class="mt-1 text-[10px] text-[#8b7e85]">{{ review.level }}</p></div><span class="text-[12px] tracking-[0.1em] text-[#e7a900]">★★★★★</span></div>
            <p class="mt-5 text-[13px] leading-6 text-[#51464d]">«{{ review.text }}»</p>
            <p class="mt-5 border-t border-[#f0e7eb] pt-4 text-[10px] text-[#8b7e85]">{{ review.date }} · Яндекс Карты</p>
          </article>
        </div>
        <a href="https://yandex.ru/maps/org/zoo_byuti/220227715176/" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-[#5b4b54] underline underline-offset-4">Все отзывы на Яндекс Картах <ArrowUpRight :size="13" /></a>
      </div>
    </section>

    <section class="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
      <div>
        <p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Как нас найти</p>
        <h2 class="text-4xl font-semibold leading-[0.98] tracking-[-0.07em] md:text-5xl">Будем рады<br />вам и вашему<br /><span class="text-[#d83d82]">питомцу.</span></h2>
        <p class="mt-6 max-w-[360px] text-[13px] leading-6 text-[#756a71]">Запись предварительная. Позвоните, чтобы уточнить свободное время и подобрать услугу.</p>
        <a href="tel:+79852139986" class="mt-7 inline-flex items-center gap-3 rounded-full bg-[#efb5cf] px-6 py-4 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#e99fc1]" style="color:#28131d !important">+7 (985) 213-99-86 <Phone :size="14" /></a>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-[#eee1e7] bg-white p-6">
          <MapPin class="text-[#d83d82]" :size="20" />
          <h3 class="mt-5 text-[14px] font-semibold">Адрес</h3>
          <p class="mt-2 text-[12px] leading-5 text-[#756a71]">Москва, шоссе Энтузиастов, 13, стр. 4<br />Вход со двора</p>
          <a href="https://yandex.ru/maps/213/moscow/house/shosse_entuziastov_13s4/Z04YcQZkS0QEQFtvfXt0cHlqYA==/" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold underline underline-offset-4">Маршрут на карте <ArrowUpRight :size="13" /></a>
        </div>
        <div class="rounded-2xl border border-[#eee1e7] bg-white p-6">
          <Clock3 class="text-[#d83d82]" :size="20" />
          <h3 class="mt-5 text-[14px] font-semibold">Время работы</h3>
          <p class="mt-2 text-[12px] leading-5 text-[#756a71]">Ежедневно<br />10:00–20:00</p>
        </div>
        <div class="overflow-hidden rounded-2xl bg-[#f4e8ed] sm:col-span-2">
          <img src="https://avatars.mds.yandex.net/get-altay/16480821/2a0000019a591dc540f36032cabfbfaf8d35/XXXL" alt="Фотография из галереи ZOO BEAUTY" loading="lazy" class="aspect-[16/7] w-full object-cover" />
          <p class="px-5 py-3 text-[10px] text-[#756a71]">Фото из галереи организации. Ориентир и точный вход уточняйте по карте.</p>
        </div>
      </div>
    </section>

    <footer id="contacts" class="bg-[#21171d] text-white">
      <div class="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
        <div>
          <p class="text-[22px] font-black tracking-[-0.07em]">ZOO BEAUTY<span class="text-[#ef9fc2]">.</span></p>
          <p class="mt-3 max-w-[320px] text-[11px] leading-5 text-white/55">Груминг-салон для собак и кошек · Москва</p>
        </div>
        <div class="flex flex-col gap-2 text-[12px] md:items-end">
          <a href="tel:+79852139986" class="font-semibold text-white">+7 (985) 213-99-86</a>
          <span class="text-white/60">Ежедневно, 10:00–20:00</span>
          <span class="mt-3 text-[10px] text-white/35">Демонстрационная концепция · GRISK.DEV</span>
        </div>
      </div>
    </footer>
  </main>
</template>
