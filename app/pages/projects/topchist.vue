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
  <main class="min-h-screen bg-[#f4f3ef] text-[#20211f]">
    <header class="border-b border-[#d9d8d1]">
      <div class="mx-auto flex min-h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <a href="#" class="text-[20px] font-semibold tracking-[-0.07em]">topchist<span class="text-[#71804a]">.</span></a>
        <nav class="hidden items-center gap-8 text-[12px] text-[#555650] md:flex">
          <a href="#services" class="hover:text-[#20211f]">Услуги</a>
          <a href="#about" class="hover:text-[#20211f]">О студии</a>
          <a href="#contacts" class="hover:text-[#20211f]">Контакты</a>
        </nav>
        <a href="tel:+79269099445" class="inline-flex items-center gap-2 border border-[#20211f] px-4 py-3 text-[12px] font-medium transition hover:bg-[#20211f] hover:text-white">
          Позвонить <Phone :size="13" />
        </a>
      </div>
    </header>

    <section class="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
      <div>
        <p class="mb-6 text-[11px] uppercase tracking-[0.16em] text-[#71804a]">Детейлинг-студия · Москва</p>
        <h1 class="max-w-[620px] text-[clamp(2.8rem,5.6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.075em]">Уход за автомобилем. Без лишнего.</h1>
        <p class="mt-7 max-w-[470px] text-[15px] leading-7 text-[#66675f]">Химчистка салона, полировка кузова и подготовка автомобиля к продаже. Сначала обсуждаем задачу и состояние машины, затем согласуем работы.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#services" class="inline-flex items-center gap-3 bg-[#71804a] px-5 py-4 text-[12px] font-medium text-white transition hover:bg-[#5e6b3b]">Посмотреть услуги <ArrowUpRight :size="15" /></a>
          <a href="#contacts" class="inline-flex items-center gap-3 border border-[#c9c8c0] px-5 py-4 text-[12px] font-medium transition hover:border-[#20211f]">Контакты</a>
        </div>
        <div class="mt-12 border-t border-[#d9d8d1] pt-5 text-[12px] text-[#77786f]">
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

    <section id="services" class="border-y border-[#d9d8d1] bg-[#ebeae5]">
      <div class="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
        <div class="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#71804a]">Услуги и стоимость</p>
            <h2 class="text-4xl font-medium tracking-[-0.065em] md:text-5xl">Выберите нужный уход</h2>
          </div>
          <p class="max-w-[360px] text-[13px] leading-6 text-[#707168]">Цены указаны по прайсу студии. Итоговую стоимость и объём работ лучше уточнить перед визитом.</p>
        </div>

        <div class="mb-6 flex flex-wrap gap-2 text-[11px]">
          <span class="border border-[#c9c8c0] bg-[#f4f3ef] px-3 py-2 text-[#555650]">Все услуги · 08</span>
          <span class="border border-[#c9c8c0] px-3 py-2 text-[#77786f]">Салон</span>
          <span class="border border-[#c9c8c0] px-3 py-2 text-[#77786f]">Кузов</span>
          <span class="border border-[#c9c8c0] px-3 py-2 text-[#77786f]">Защита</span>
        </div>

        <div class="grid gap-px border border-[#d2d1c9] bg-[#d2d1c9] sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="service in services" :key="service.number" class="group flex min-h-[245px] flex-col bg-[#f4f3ef] p-5 transition-colors hover:bg-white md:p-6">
            <div class="flex items-center justify-between">
              <span class="text-[10px] tracking-[0.12em] text-[#85867e]">{{ service.number }}</span>
              <span class="text-[10px] text-[#71804a]">{{ service.category }}</span>
            </div>
            <div class="mt-10">
              <h3 class="max-w-[230px] text-[19px] font-medium leading-[1.12] tracking-[-0.045em]">{{ service.title }}</h3>
              <p class="mt-3 min-h-[54px] text-[12px] leading-5 text-[#77786f]">{{ service.description }}</p>
            </div>
            <div class="mt-auto flex items-end justify-between gap-3 border-t border-[#deddd6] pt-4">
              <span class="text-[17px] font-semibold tracking-[-0.04em]">{{ service.price }}</span>
              <a href="#contacts" :aria-label="'Уточнить стоимость услуги: ' + service.title" class="grid size-8 place-items-center rounded-full border border-[#c9c8c0] text-[#555650] transition group-hover:border-[#71804a] group-hover:bg-[#71804a] group-hover:text-white"><ArrowUpRight :size="15" /></a>
            </div>
          </article>
        </div>
        <p class="mt-4 text-[10px] leading-5 text-[#85867e]">Информация и цены перенесены из публичного каталога студии. Условия и актуальность прайса необходимо подтвердить у Topchist.</p>
      </div>
    </section>

    <section id="about" class="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">
      <div>
        <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#71804a]">Как проходит работа</p>
        <h2 class="max-w-[420px] text-4xl font-medium leading-[1.02] tracking-[-0.065em] md:text-5xl">Понятно — от первого звонка до готового автомобиля.</h2>
      </div>
      <ol class="border-t border-[#d9d8d1]">
        <li v-for="(step, index) in steps" :key="step" class="grid grid-cols-[42px_1fr] gap-4 border-b border-[#d9d8d1] py-5">
          <span class="text-[11px] text-[#71804a]">0{{ index + 1 }}</span>
          <p class="max-w-[570px] text-[14px] leading-6 text-[#555650]">{{ step }}</p>
        </li>
      </ol>
    </section>

    <section class="bg-[#20211f] text-[#f4f3ef]">
      <div class="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 md:grid-cols-[1fr_auto] md:items-end lg:px-8 lg:py-16">
        <div>
          <p class="mb-4 text-[11px] uppercase tracking-[0.16em] text-[#b8c48e]">Topchist Detailing</p>
          <h2 class="max-w-[620px] text-4xl font-medium leading-[1.02] tracking-[-0.065em] md:text-5xl">Обсудим, что нужно вашему автомобилю?</h2>
          <p class="mt-5 max-w-[420px] text-[13px] leading-6 text-white/60">Позвоните мастеру и расскажите о задаче. При необходимости можно заранее отправить фотографии автомобиля.</p>
        </div>
        <a href="tel:+79269099445" class="inline-flex items-center gap-3 bg-[#d6dfb4] px-6 py-4 text-[13px] font-medium text-[#20211f] transition hover:bg-white">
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