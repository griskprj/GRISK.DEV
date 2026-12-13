<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, MapPin, Phone, Clock3, ChevronLeft, ChevronRight, X, Scissors, Heart, Sparkles } from 'lucide-vue-next'

useSeoMeta({
  title: 'ZOO BEAUTY — груминг собак и кошек в Москве',
  description: 'Груминг-салон ZOO BEAUTY на шоссе Энтузиастов в Москве. Услуги и цены, фотографии работ, отзывы и контакты.',
  ogTitle: 'ZOO BEAUTY — забота о красоте питомца',
  ogDescription: 'Груминг собак и кошек. Москва, шоссе Энтузиастов, 13с4.',
  ogType: 'website',
})

useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%23e85b98'/%3E%3Cpath d='M20 30c-7-7-12 2-7 8 3 4 8 2 10-2m21-6c7-7 12 2 7 8-3 4-8 2-10-2M25 19c-2-9-11-8-11 0 0 6 6 8 10 5m15-5c2-9 11-8 11 0 0 6-6 8-10 5M32 29c-10 0-17 10-14 17 2 6 9 4 14 1 5 3 12 5 14-1 3-7-4-17-14-17Z' fill='white'/%3E%3C/svg%3E" }],
})

const services = [
  { title: 'Экспресс-линька корги', detail: '8 кг · Вычёс, мытьё, экспресс-линька', price: '3 800 ₽', group: 'Собаки' },
  { title: 'Вычёс кота', detail: '4 кг · Вычёс кота, кошки, экспресс-линька', price: '3 800 ₽', group: 'Кошки' },
  { title: 'Стрижка и вычёсывание шпица', detail: '5 кг · Стрижка и вычёсывание шпица, уход за шерстью, мытьё', price: '3 800 ₽', group: 'Собаки' },
  { title: 'Груминг мальтипу', detail: '5 кг · Стрижка собак и кошек, уход за домашними питомцами', price: '3 500 ₽', group: 'Собаки' },
  { title: 'Стрижка йорка', detail: '3 кг · Стрижка, гигиена, мытьё, уход за домашними питомцами', price: '3 000 ₽', group: 'Собаки' },
  { title: 'Комплекс для таксы', detail: '8 кг · Вычёс, стрижка, комплекс', price: '3 800 ₽', group: 'Собаки' },
]

const serviceFilter = ref('Все')
const filteredServices = computed(() => serviceFilter.value === 'Все'
  ? services
  : services.filter(service => service.group === serviceFilter.value))

const photos = [
  { src: 'https://avatars.mds.yandex.net/get-altay/16161139/2a0000019a58fdd868c597e74b889567fb78/XXXL', alt: 'Шпиц после груминга в ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16480821/2a0000019a591dc540f36032cabfbfaf8d35/XXXL', alt: 'Рабочее место грумера ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/15394162/2a0000019a587ad9f67b6aee01e33fd950c1/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16503558/2a0000019a58600bc6b3fadf8f88bd603791/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16318204/2a0000019a58fdcebd4d6a8b3cd0d351df06/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16136444/2a0000019a58fdd3233d80c7feec9d043b16/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
  { src: 'https://avatars.mds.yandex.net/get-altay/16413591/2a0000019a5879f1d9cbad965dad98c9c2ba/XXXL', alt: 'Фотография из галереи ZOO BEAUTY' },
]

const activePhoto = ref<number | null>(null)
const openPhoto = (index: number) => { activePhoto.value = index }
const closePhoto = () => { activePhoto.value = null }
const nextPhoto = () => { if (activePhoto.value !== null) activePhoto.value = (activePhoto.value + 1) % photos.length }
const prevPhoto = () => { if (activePhoto.value !== null) activePhoto.value = (activePhoto.value - 1 + photos.length) % photos.length }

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
  <main class="min-h-screen overflow-hidden bg-[#fffdfd] text-[#20191d]">
    <header class="sticky top-0 z-40 border-b border-[#eee5e9] bg-[#fffdfd]/95 backdrop-blur">
      <div class="mx-auto flex min-h-[72px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <a href="#" class="flex items-center gap-2.5" aria-label="ZOO BEAUTY — главная">
          <span class="grid size-9 place-items-center rounded-full bg-[#e95c98] text-[19px] font-black text-white">Z</span>
          <span class="text-[17px] font-black leading-none tracking-[-0.07em]">ZOO BEAUTY<span class="text-[#e95c98]">.</span></span>
        </a>
        <nav class="hidden items-center gap-7 text-[12px] text-[#655a60] md:flex">
          <a href="#services" class="transition hover:text-[#cf3e7d]">Услуги</a>
          <a href="#works" class="transition hover:text-[#cf3e7d]">Работы</a>
          <a href="#about" class="transition hover:text-[#cf3e7d]">О мастере</a>
          <a href="#reviews" class="transition hover:text-[#cf3e7d]">Отзывы</a>
          <a href="#contacts" class="transition hover:text-[#cf3e7d]">Контакты</a>
        </nav>
        <a href="tel:+79852139986" class="inline-flex items-center gap-2 rounded-full bg-[#f2b5ce] px-4 py-3 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#e99cbd]" style="color:#28131d !important">
          Позвонить <Phone :size="13" />
        </a>
      </div>
      <nav class="flex gap-5 overflow-x-auto border-t border-[#f2eaee] px-5 py-3 text-[11px] text-[#655a60] md:hidden">
        <a href="#services" class="shrink-0">Услуги</a><a href="#works" class="shrink-0">Работы</a><a href="#about" class="shrink-0">О мастере</a><a href="#reviews" class="shrink-0">Отзывы</a><a href="#contacts" class="shrink-0">Контакты</a>
      </nav>
    </header>

    <section class="relative mx-auto grid max-w-[1240px] gap-9 px-5 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:px-8">
      <div class="relative z-10">
        <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f0dce5] bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#a51b59]">
          <span class="size-1.5 rounded-full bg-[#df4f91]" /> Груминг-салон · Москва
        </p>
        <h1 class="max-w-[620px] text-[clamp(3.35rem,7vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.085em]">Красота<br />в каждой<br /><span class="text-[#d83d82]">детали.</span></h1>
        <p class="mt-7 max-w-[430px] text-[15px] leading-7 text-[#6e646b]">Груминг собак и кошек, уход за шерстью и гигиенические процедуры. Внимание к питомцу — на каждом этапе.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="tel:+79852139986" class="inline-flex items-center gap-3 rounded-full bg-[#efb5cf] px-6 py-4 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#e99fc1]" style="color:#28131d !important">Позвонить и записаться <ArrowUpRight :size="15" /></a>
          <a href="#services" class="inline-flex items-center gap-3 rounded-full border border-[#ded4d9] bg-white px-6 py-4 text-[12px] font-semibold text-[#241d21] transition hover:border-[#d83d82]" style="color:#241d21 !important">Услуги и цены</a>
        </div>
        <div class="mt-11 grid max-w-[410px] grid-cols-3 gap-3 border-t border-[#eee1e7] pt-5">
          <div><p class="text-[25px] font-semibold tracking-[-0.06em]">5,0</p><p class="mt-1 text-[10px] text-[#82767e]">100 оценок</p></div>
          <div><p class="text-[25px] font-semibold tracking-[-0.06em]">63</p><p class="mt-1 text-[10px] text-[#82767e]">отзыва</p></div>
          <div><p class="text-[25px] font-semibold tracking-[-0.06em]">10–20</p><p class="mt-1 text-[10px] text-[#82767e]">ежедневно</p></div>
        </div>
      </div>
      <div class="relative pb-4">
        <div class="absolute -right-8 -top-8 size-48 rounded-full bg-[#f8dce8] blur-3xl" />
        <div class="relative overflow-hidden rounded-[1.8rem] bg-[#f8e9ef]">
          <img :src="photos[0].src" :alt="photos[0].alt" class="aspect-[5/4] w-full object-cover" fetchpriority="high" />
        </div>
        <div class="absolute -bottom-1 left-5 flex items-center gap-3 rounded-2xl border border-[#f1e4e9] bg-white px-4 py-3 shadow-sm">
          <span class="grid size-9 place-items-center rounded-full bg-[#fff0f6] text-[#d83d82]"><Heart :size="17" /></span>
          <div><p class="text-[9px] uppercase tracking-[0.13em] text-[#a51b59]">ZOO BEAUTY</p><p class="mt-1 text-[12px] font-semibold">Забота, которую видно</p></div>
        </div>
      </div>
    </section>

    <section id="services" class="scroll-mt-28 border-y border-[#eee4e9] bg-[#fff7fa]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Услуги и стоимость</p><h2 class="text-4xl font-semibold tracking-[-0.07em] md:text-5xl">Уход с вниманием</h2></div>
          <p class="max-w-[360px] text-[12px] leading-6 text-[#756a71]">Выберите категорию, чтобы посмотреть позиции из опубликованного прайса.</p>
        </div>
        <div class="mb-5 flex flex-wrap gap-2">
          <button v-for="filter in ['Все', 'Собаки', 'Кошки']" :key="filter" type="button" class="rounded-full border px-5 py-2.5 text-[11px] font-semibold transition" :class="serviceFilter === filter ? 'border-[#21171d] bg-[#21171d] text-white' : 'border-[#e7d9e0] bg-white text-[#4f434a] hover:border-[#d83d82]'" @click="serviceFilter = filter">{{ filter }}</button>
        </div>
        <div class="grid gap-3 md:grid-cols-2">
          <article v-for="(service, index) in filteredServices" :key="service.title" class="group flex min-h-[166px] flex-col justify-between rounded-2xl border border-[#eee1e7] bg-white p-5 transition hover:border-[#e6a2c0] md:p-6">
            <div class="flex items-start justify-between gap-4">
              <div><span class="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#bd3978]">{{ service.group }}</span><h3 class="mt-3 max-w-[380px] text-[18px] font-semibold leading-tight tracking-[-0.04em]">{{ service.title }}</h3><p class="mt-2 text-[11px] leading-5 text-[#82767e]">{{ service.detail }}</p></div>
              <span class="shrink-0 rounded-full bg-[#fff0f6] px-3 py-2 text-[12px] font-bold text-[#a51b59]">{{ service.price }}</span>
            </div>
            <a href="tel:+79852139986" class="mt-5 inline-flex w-fit items-center gap-2 text-[11px] font-semibold text-[#3b3036] underline decoration-[#e9b5cc] underline-offset-4 transition group-hover:text-[#bd3978]">Уточнить и записаться <ArrowUpRight :size="13" /></a>
          </article>
        </div>
        <p class="mt-5 text-[10px] leading-5 text-[#8b7e85]">Показаны позиции из предоставленного скриншота прайса. Полный перечень услуг и актуальные цены необходимо подтвердить у салона.</p>
      </div>
    </section>

    <section id="works" class="scroll-mt-28 mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-24">
      <div class="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Галерея</p><h2 class="text-4xl font-semibold tracking-[-0.07em] md:text-5xl">Работы, которые говорят сами</h2></div>
        <a href="https://yandex.ru/maps/org/zoo_byuti/220227715176/gallery/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[11px] font-semibold text-[#5b4b54] underline underline-offset-4">Все фото на Яндекс Картах <ArrowUpRight :size="13" /></a>
      </div>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <button v-for="(photo, index) in photos" :key="photo.src" type="button" class="group relative block overflow-hidden rounded-2xl bg-[#f5e8ee] text-left" :class="index === 0 ? 'col-span-2 row-span-2' : ''" :aria-label="'Открыть фотографию ' + (index + 1)" @click="openPhoto(index)">
          <img :src="photo.src" :alt="photo.alt" loading="lazy" class="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" />
          <span class="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-2 text-[10px] font-semibold text-[#2b2026] opacity-0 transition group-hover:opacity-100">Увеличить ↗</span>
        </button>
      </div>
      <p class="mt-4 text-[10px] leading-5 text-[#8b7e85]">Фотографии из галереи организации на Яндекс Картах. Использование изображений на коммерческом сайте необходимо согласовать с владельцем салона.</p>
    </section>

    <section id="about" class="scroll-mt-28 border-y border-[#eee4e9] bg-[#21171d] text-white">
      <div class="mx-auto grid max-w-[1240px] gap-9 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-20">
        <div>
          <p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f0a2c2]">Знакомство</p>
          <h2 class="text-4xl font-semibold leading-[0.98] tracking-[-0.07em] md:text-5xl">Внимание к питомцу —<br /><span class="text-[#f0a2c2]">в каждой детали.</span></h2>
          <p class="mt-6 max-w-[440px] text-[13px] leading-6 text-white/65">В отзывах клиентов отдельно отмечают мастера Эльвиру и внимательное отношение к питомцам. Для нас важно, чтобы знакомство с салоном начиналось с доверия.</p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
            <span class="grid size-10 place-items-center rounded-full bg-[#f0a2c2]/15 text-[#f0a2c2]"><Scissors :size="19" /></span>
            <h3 class="mt-5 text-[15px] font-semibold">Мастер Эльвира</h3>
            <p class="mt-2 text-[11px] leading-5 text-white/55">Имя мастера упоминается в отзывах клиентов. Подробнее о специалисте можно рассказать после согласования информации с салоном.</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
            <span class="grid size-10 place-items-center rounded-full bg-[#f0a2c2]/15 text-[#f0a2c2]"><Sparkles :size="19" /></span>
            <h3 class="mt-5 text-[15px] font-semibold">Обучение и сертификаты</h3>
            <p class="mt-2 text-[11px] leading-5 text-white/55">Раздел для подтверждённых сертификатов и профессионального обучения — добавим документы после получения от владельца.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="reviews" class="scroll-mt-28 border-b border-[#eee4e9] bg-[#fff7fa]">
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
        <a href="https://yandex.ru/maps/org/zoo_byuti/220227715176/" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-[#5b4b54] underline underline-offset-4">Читать все отзывы на Яндекс Картах <ArrowUpRight :size="13" /></a>
      </div>
    </section>

    <section id="contacts" class="scroll-mt-28 mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
      <div>
        <p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bd3978]">Контакты</p>
        <h2 class="text-4xl font-semibold leading-[0.98] tracking-[-0.07em] md:text-5xl">Будем рады<br />вам и вашему<br /><span class="text-[#d83d82]">питомцу.</span></h2>
        <p class="mt-6 max-w-[360px] text-[13px] leading-6 text-[#756a71]">Запись предварительная. Позвоните, чтобы уточнить свободное время и подобрать услугу.</p>
        <a href="tel:+79852139986" class="mt-7 inline-flex items-center gap-3 rounded-full bg-[#efb5cf] px-6 py-4 text-[12px] font-semibold text-[#28131d] transition hover:bg-[#e99fc1]" style="color:#28131d !important">+7 (985) 213-99-86 <Phone :size="14" /></a>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-[#eee1e7] bg-white p-6">
          <MapPin class="text-[#d83d82]" :size="20" /><h3 class="mt-5 text-[14px] font-semibold">Адрес</h3>
          <p class="mt-2 text-[12px] leading-5 text-[#756a71]">Москва, шоссе Энтузиастов, 13, стр. 4<br />Вход со двора</p>
          <a href="https://yandex.ru/maps/213/moscow/house/shosse_entuziastov_13s4/Z04YcQZkS0QEQFtvfXt0cHlqYA==/" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold underline underline-offset-4">Построить маршрут <ArrowUpRight :size="13" /></a>
        </div>
        <div class="rounded-2xl border border-[#eee1e7] bg-white p-6">
          <Clock3 class="text-[#d83d82]" :size="20" /><h3 class="mt-5 text-[14px] font-semibold">Время работы</h3><p class="mt-2 text-[12px] leading-5 text-[#756a71]">Ежедневно<br />10:00–20:00</p>
        </div>
        <a href="https://yandex.ru/maps/213/moscow/house/shosse_entuziastov_13s4/Z04YcQZkS0QEQFtvfXt0cHlqYA==/" target="_blank" rel="noopener noreferrer" class="group flex min-h-[130px] items-end justify-between rounded-2xl bg-[#f8e8ef] p-6 text-[#34232c] transition hover:bg-[#f3d9e5] sm:col-span-2">
          <div><p class="text-[10px] uppercase tracking-[0.15em] text-[#a94b75]">Мы на карте</p><p class="mt-2 text-[20px] font-semibold tracking-[-0.04em]">Шоссе Энтузиастов, 13с4</p><p class="mt-1 text-[11px] text-[#756a71]">Вход со двора · Москва</p></div><span class="grid size-11 place-items-center rounded-full bg-white text-[#a51b59]"><ArrowUpRight :size="18" /></span>
        </a>
      </div>
    </section>

    <footer class="bg-[#21171d] text-white">
      <div class="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
        <div><p class="text-[22px] font-black tracking-[-0.07em]">ZOO BEAUTY<span class="text-[#ef9fc2]">.</span></p><p class="mt-3 max-w-[320px] text-[11px] leading-5 text-white/55">Груминг-салон для собак и кошек · Москва</p></div>
        <div class="flex flex-col gap-2 text-[12px] md:items-end"><a href="tel:+79852139986" class="font-semibold text-white">+7 (985) 213-99-86</a><span class="text-white/60">Ежедневно, 10:00–20:00</span><span class="mt-3 text-[10px] text-white/35">Демонстрационная концепция · GRISK.DEV</span></div>
      </div>
    </footer>

    <Teleport to="body">
      <div v-if="activePhoto !== null" class="fixed inset-0 z-[100] flex items-center justify-center bg-[#130e12]/95 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Просмотр фотографии" @click.self="closePhoto" @keydown.esc="closePhoto">
        <button type="button" class="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20" aria-label="Закрыть" @click="closePhoto"><X :size="22" /></button>
        <button type="button" class="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6" aria-label="Предыдущее фото" @click="prevPhoto"><ChevronLeft :size="24" /></button>
        <img :src="photos[activePhoto].src" :alt="photos[activePhoto].alt" class="max-h-[85vh] max-w-[82vw] rounded-xl object-contain shadow-2xl" />
        <button type="button" class="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6" aria-label="Следующее фото" @click="nextPhoto"><ChevronRight :size="24" /></button>
        <p class="absolute bottom-5 text-[11px] text-white/65">{{ (activePhoto ?? 0) + 1 }} / {{ photos.length }}</p>
      </div>
    </Teleport>
  </main>
</template>
