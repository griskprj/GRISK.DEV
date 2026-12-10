<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from 'lucide-vue-next'

useSeoMeta({
  title: 'GRISK.DEV — сайты и digital-дизайн',
  description: 'Разработка современных сайтов и дизайн карточек товаров для бизнеса.',
  ogTitle: 'GRISK.DEV — Digital solutions',
  ogDescription: 'Сайты и визуальные решения для бизнеса.',
  ogType: 'website',
})

const services = [
  {
    number: '01',
    title: 'Разработка сайтов',
    description: 'Быстрые, продуманные сайты для компаний, которым важно профессионально выглядеть в интернете.',
    tags: ['Landing pages', 'Corporate websites', 'Nuxt / Vue'],
    href: '#contact',
  },
  {
    number: '02',
    title: 'Дизайн маркетплейсов',
    description: 'Инфографика и визуальная упаковка товаров для Ozon и Wildberries.',
    tags: ['Product cards', 'Infographics', 'Figma'],
    href: '#contact',
  },
]

const projects = [
  {
    number: '01',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Автосервис',
    description: 'Концепция сайта для современной автомобильной мастерской.',
    label: 'Концепт сайта',
  },
  {
    number: '02',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Строительная компания',
    description: 'Цифровая презентация услуг и реализованных проектов.',
    label: 'Концепт сайта',
  },
  {
    number: '03',
    category: 'MARKETPLACE DESIGN',
    title: 'Мотоэкипировка',
    description: 'Инфографика товара с акцентом на детали и характеристики.',
    label: 'Концепт карточки',
  },
]
</script>

<template>
  <main>
    <header class="container-shell">
      <div class="flex min-h-[88px] items-center justify-between border-b hairline">
        <a href="#" class="text-[22px] font-semibold tracking-[-0.08em]" aria-label="GRISK.DEV — на главную">
          GRISK.DEV<span class="text-[#92928b]">®</span>
        </a>

        <nav class="hidden items-center gap-9 text-[13px] text-muted md:flex" aria-label="Основная навигация">
          <a href="#services" class="transition-colors hover:text-black">Услуги</a>
          <a href="#projects" class="transition-colors hover:text-black">Проекты</a>
          <a href="#about" class="transition-colors hover:text-black">Обо мне</a>
        </nav>

        <a
          href="#contact"
          class="inline-flex items-center gap-2 rounded-full border border-[#171717] px-5 py-3 text-[12px] font-medium transition-colors hover:bg-[#171717] hover:text-white"
        >
          Обсудить проект <MoveUpRight :size="14" :stroke-width="1.7" />
        </a>
      </div>
    </header>

    <section class="container-shell pb-28 pt-24 md:pb-40 md:pt-36">
      <div class="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-14">
        <div class="flex items-center gap-3">
          <span class="h-2 w-2 rounded-full bg-[#9bdc55]" />
          <p class="eyebrow text-muted">Независимая digital-практика</p>
        </div>
        <p class="eyebrow text-muted">WEB DEVELOPMENT &nbsp; / &nbsp; MARKETPLACE DESIGN</p>
      </div>

      <h1 class="display-heading max-w-[1120px]">
        Делаю цифровое
        <span class="block text-[#92928b]">понятным.</span>
      </h1>

      <div class="mt-14 grid gap-8 border-t hairline pt-7 md:mt-20 md:grid-cols-[1fr_minmax(260px,420px)] md:items-end md:gap-12">
        <div class="flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] text-muted">
          <span>01 — Сайты для бизнеса</span>
          <span>02 — Дизайн карточек товаров</span>
        </div>

        <div class="max-w-[420px]">
          <p class="text-[16px] leading-[1.75] text-muted md:text-[17px]">
            Разрабатываю сайты и создаю визуальный контент для компаний, которым важно уверенно выглядеть в интернете.
          </p>
          <a href="#projects" class="group mt-7 inline-flex items-center gap-3 text-[13px] font-medium">
            Смотреть проекты
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7f36b] transition-transform group-hover:translate-x-1 group-hover:translate-y-1">
              <ArrowDownRight :size="18" :stroke-width="1.6" />
            </span>
          </a>
        </div>
      </div>

      <div class="mt-20 flex items-center justify-between border-t hairline pt-5 md:mt-28">
        <p class="eyebrow text-muted">Независимая практика · 2026</p>
        <a href="#services" class="eyebrow inline-flex items-center gap-2 text-muted transition-colors hover:text-black">
          Изучить услуги <ArrowDownRight :size="14" />
        </a>
      </div>
    </section>

    <section id="services" class="border-y hairline">
      <div class="container-shell py-20 md:py-28">
        <div class="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <div>
            <p class="eyebrow mb-5 text-muted">01 / Чем могу помочь</p>
            <h2 class="section-heading">Услуги<span class="text-muted">.</span></h2>
          </div>
          <p class="hidden max-w-[250px] text-[13px] leading-relaxed text-muted md:block">
            Два направления, объединённые вниманием к деталям и задачам бизнеса.
          </p>
        </div>

        <div class="grid border-t hairline md:grid-cols-2">
          <article
            v-for="(service, index) in services"
            :key="service.number"
            class="group border-b hairline py-8 md:py-10"
            :class="index === 0 ? 'md:border-r md:pr-10' : 'md:pl-10'"
          >
            <div class="mb-12 flex items-center justify-between">
              <span class="eyebrow text-muted">{{ service.number }} / SERVICE</span>
              <ArrowUpRight :size="20" :stroke-width="1.4" class="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <h3 class="mb-4 text-[clamp(1.8rem,3vw,2.7rem)] font-medium tracking-[-0.06em]">{{ service.title }}</h3>
            <p class="mb-8 max-w-[420px] text-[14px] leading-[1.7] text-muted">{{ service.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="tag in service.tags" :key="tag" class="rounded-full border hairline px-3 py-1.5 text-[11px] text-muted">
                {{ tag }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="projects" class="container-shell py-20 md:py-28">
      <div class="mb-12 flex items-end justify-between gap-6 md:mb-16">
        <div>
          <p class="eyebrow mb-5 text-muted">02 / Избранные проекты</p>
          <h2 class="section-heading">Выбранные<br />работы<span class="text-muted">.</span></h2>
        </div>
        <span class="eyebrow hidden text-muted md:block">Концепты и учебные проекты · 2026</span>
      </div>

      <div class="grid gap-x-6 gap-y-12 md:grid-cols-2">
        <article
          v-for="(project, index) in projects"
          :key="project.number"
          class="project-card group"
          :class="index === 0 ? 'md:col-span-2' : ''"
        >
          <div
            class="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e9e9e3]"
            :class="index === 0 ? 'md:aspect-[2.05/1]' : ''"
          >
            <div class="absolute inset-5 border border-[#d5d5ce] md:inset-8" />
            <div class="relative text-center">
              <p class="eyebrow mb-3 text-[#777772]">{{ project.category }}</p>
              <p class="text-2xl font-medium tracking-[-0.06em] text-[#aaa9a1] md:text-4xl">
                {{ project.title }}
              </p>
              <p class="mt-3 text-[10px] uppercase tracking-[0.16em] text-[#92928b]">
                Изображение проекта появится здесь
              </p>
            </div>
            <span class="absolute bottom-4 left-4 rounded-full border border-[#d5d5ce] bg-[#f5f5f2] px-3 py-1.5 text-[10px] text-[#55554f]">
              {{ project.label }}
            </span>
          </div>

          <div class="flex items-start justify-between gap-5 pt-5">
            <div>
              <p class="eyebrow mb-2 text-muted">{{ project.category }}</p>
              <h3 class="text-[22px] font-medium tracking-[-0.055em]">{{ project.title }}</h3>
              <p class="mt-2 max-w-[420px] text-[13px] leading-relaxed text-muted">{{ project.description }}</p>
            </div>
            <span class="eyebrow pt-1 text-muted">{{ project.number }}</span>
          </div>
        </article>
      </div>
    </section>

    <section id="about" class="bg-[#eaeae4]">
      <div class="container-shell grid gap-10 py-20 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-28">
        <div>
          <p class="eyebrow mb-5 text-muted">03 / Подход</p>
          <h2 class="section-heading">Меньше<br />шума.<br /><span class="text-muted">Больше смысла.</span></h2>
        </div>
        <div class="flex flex-col justify-between gap-10">
          <p class="max-w-[540px] text-[18px] leading-[1.65] tracking-[-0.025em] md:text-[22px]">
            Хороший дизайн начинается не с эффектов, а с понимания задачи. Я стараюсь делать цифровые продукты понятными, аккуратными и удобными в использовании.
          </p>
          <div class="grid grid-cols-2 gap-6 border-t border-[#d3d3cc] pt-6">
            <div>
              <p class="eyebrow mb-3 text-muted">01 / Внимание</p>
              <p class="text-[13px] leading-relaxed">К деталям, структуре и визуальному ритму.</p>
            </div>
            <div>
              <p class="eyebrow mb-3 text-muted">02 / Практичность</p>
              <p class="text-[13px] leading-relaxed">Решения должны работать на реальные задачи бизнеса.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer id="contact" class="container-shell py-20 md:py-28">
      <div class="border-b hairline pb-14 md:pb-20">
        <p class="eyebrow mb-6 text-muted">04 / Следующий шаг</p>
        <h2 class="max-w-[900px] text-[clamp(3.2rem,8vw,7.5rem)] font-medium leading-[0.92] tracking-[-0.085em]">
          Есть задача?<br />
          <span class="text-muted">Давайте обсудим.</span>
        </h2>
        <a
          href="https://t.me/"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-10 inline-flex items-center gap-3 rounded-full bg-[#171717] px-6 py-4 text-[13px] font-medium transition-transform hover:translate-y-[-2px]"
          style="color: #ffffff;"
        >
          Написать в Telegram <MoveUpRight :size="16" />
        </a>
      </div>

      <div class="flex flex-col justify-between gap-5 pt-6 text-[11px] text-muted md:flex-row md:items-center">
        <a href="#" class="text-[18px] font-semibold tracking-[-0.075em] text-[#171717]">GRISK.DEV®</a>
        <p>Independent digital practice · 2026</p>
        <p>© {{ new Date().getFullYear() }} GRISK.DEV. Все права защищены.</p>
      </div>
    </footer>
  </main>
</template>
