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
    category: 'PRODUCT DEVELOPMENT / FULLSTACK',
    title: 'MotoBind',
    description: 'Полноценная платформа для управления мотоциклом, обслуживания и технических знаний.',
    label: 'Собственный продукт',
    href: '/projects/motobind',
    image: '/images/projects/motobind/landing.webp',
  },
  {
    number: '02',
    category: 'MARKETPLACE DESIGN / INFOGRAPHICS',
    title: 'Карточки товара',
    description: 'Серия инфографики для прозрачной двусторонней клейкой ленты.',
    label: 'Дизайн маркетплейса',
    href: '/projects/marketplace',
    image: '/images/projects/marketplace/tape-01.webp',
  },
  {
    number: '03',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Автосервис',
    description: 'Концепция сайта для современной автомобильной мастерской.',
    label: 'Концепт сайта',
    href: '/projects/autoservice',
  },
  {
    number: '04',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Строительная компания',
    description: 'Цифровая презентация услуг и реализованных проектов.',
    label: 'Концепт сайта',
  },
  {
    number: '05',
    category: 'MARKETPLACE DESIGN',
    title: 'Мотоэкипировка',
    description: 'Инфографика товара с акцентом на детали и характеристики.',
    label: 'Концепт карточки',
  },
  {
    number: '06',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Topchist Detailing',
    description: 'Концепция сайта для студии детейлинга и ухода за автомобилями.',
    label: 'Концепт сайта',
    href: '/projects/topchist',
  },
  {
    number: '07',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'ZOO BEAUTY',
    description: 'Концепция сайта для груминг-салона собак и кошек в Москве.',
    label: 'Концепт сайта',
    href: '/projects/zoobeauty',
  },
]
</script>

<template>
  <main>
    <header class="container-shell">
      <div class="flex min-h-[88px] items-center justify-between border-b hairline">
        <a href="#" class="text-[22px] font-semibold tracking-[-0.08em]" aria-label="GRISK.DEV — на главную">
          GRISK.DEV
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

    <section class="container-shell pb-24 pt-24 md:pb-32 md:pt-36">
      <p class="eyebrow mb-10 text-muted md:mb-14">WEB DEVELOPMENT &nbsp; / &nbsp; MARKETPLACE DESIGN</p>

      <h1 class="display-heading max-w-[1120px]">
        Сайты и визуал
        <span class="block text-[#92928b]">для бизнеса.</span>
      </h1>

      <div class="mt-12 grid gap-8 border-t hairline pt-6 md:mt-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div class="max-w-[590px]">
          <p class="text-[16px] leading-[1.75] text-muted md:text-[18px]">
            Разрабатываю сайты на Nuxt и создаю инфографику для товаров на Ozon и Wildberries. От структуры и визуальной идеи до готового результата.
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" class="group inline-flex items-center gap-3 rounded-full bg-[#c7f34a] px-5 py-3.5 text-[13px] font-medium text-[#171717] transition-transform hover:translate-y-[-2px] hover:bg-[#d7ff68]">
              Смотреть проекты <ArrowDownRight :size="16" :stroke-width="1.6" />
            </a>
            <a href="#contact" class="inline-flex items-center gap-2 rounded-full border hairline px-5 py-3.5 text-[13px] font-medium transition-colors hover:border-[#171717]">
              Обсудить задачу <MoveUpRight :size="14" />
            </a>
          </div>
        </div>
        <div class="flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-muted md:justify-end">
          <span>Nuxt / Vue</span>
          <span>Figma</span>
          <span>Ozon / WB</span>
        </div>
      </div>
    </section>

    <section id="services" class="border-y hairline">
      <div class="container-shell py-24 md:py-32">
        <div class="mb-12 md:mb-16">
          <p class="eyebrow mb-5 text-muted">01 / Услуги</p>
          <h2 class="section-heading">Чем могу помочь<span class="text-muted">.</span></h2>
        </div>

        <div class="grid gap-4 md:grid-cols-2 md:gap-5">
          <NuxtLink
            v-for="service in services"
            :key="service.number"
            :to="service.href"
            :aria-label="service.title + ' — обсудить проект'"
            class="group flex min-h-[360px] flex-col border hairline bg-[#f8f8f5] p-7 transition-all duration-300 hover:bg-white hover:border-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] md:min-h-[410px] md:p-10"
          >
            <div class="flex items-center justify-between">
              <span class="eyebrow text-muted">{{ service.number }} / SERVICE</span>
              <span class="flex h-10 w-10 items-center justify-center rounded-full border hairline transition-all duration-300 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-white">
                <ArrowUpRight :size="18" :stroke-width="1.5" />
              </span>
            </div>

            <div class="mt-16 md:mt-20">
              <h3 class="max-w-[440px] text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.07em]">
                {{ service.title }}
              </h3>
              <p class="mt-5 max-w-[430px] text-[14px] leading-[1.75] text-muted md:text-[15px]">
                {{ service.description }}
              </p>
            </div>

            <div class="mt-auto flex flex-wrap gap-2 pt-10">
              <span
                v-for="tag in service.tags"
                :key="tag"
                class="rounded-full border hairline px-3 py-2 text-[11px] text-muted"
              >
                {{ tag }}
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section id="projects" class="container-shell py-24 md:py-32">
      <div class="mb-12 md:mb-16">
        <p class="eyebrow mb-5 text-muted">02 / Проекты</p>
        <h2 class="section-heading">Примеры работ<span class="text-muted">.</span></h2>
        <p class="mt-5 max-w-[560px] text-[14px] leading-[1.75] text-muted md:text-[15px]">
          Здесь — собственный цифровой продукт и примеры визуальной работы. Каждый проект открывается отдельной страницей с деталями.
        </p>
      </div>

      <div class="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-16">
        <template v-for="(project, index) in projects" :key="project.number">
          <NuxtLink
            v-if="project.href"
            :to="project.href"
            class="project-card group block min-w-0"
            :class="index === 0 ? 'md:col-span-2' : ''"
          >
            <div class="relative aspect-[2.15/1] overflow-hidden bg-[#101014]">
              <img v-if="project.image" :src="project.image" :alt="project.title" class="block h-full w-full transition-transform duration-500 group-hover:scale-[1.015]" :class="index === 0 ? 'object-cover object-top' : 'object-contain p-3'" />
              <div v-else-if="project.title === 'ZOO BEAUTY'" class="absolute inset-0 overflow-hidden bg-[#f8e4ed] transition-transform duration-500 group-hover:scale-[1.015]">
                <span class="absolute -right-5 -top-10 text-[clamp(8rem,22vw,17rem)] font-black leading-none tracking-[-0.12em] text-[#eaa6c4]/35">Z</span>
                <span class="absolute bottom-8 left-8 text-[clamp(2.2rem,6vw,5rem)] font-black leading-none tracking-[-0.09em] text-[#21171d]">ZOO <span class="text-[#d83d82]">BEAUTY.</span></span>
                <span class="absolute left-9 top-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8e4264]">Grooming studio · Moscow</span>
              </div>
              <div v-else class="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(215,75,43,0.28),transparent_42%),linear-gradient(135deg,#242629,#101113)] transition-transform duration-500 group-hover:scale-[1.015]">
                <span class="absolute right-8 top-1/2 -translate-y-1/2 text-[clamp(5rem,16vw,13rem)] font-black leading-none tracking-[-0.12em] text-white/[0.08]">27</span>
                <span class="absolute bottom-8 left-8 text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.09em] text-white">GARAGE <span class="text-[#ef684b]">27.</span></span>
              </div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
              <span class="absolute bottom-5 left-5 rounded-full border border-white/25 bg-black/45 px-3 py-2 text-[10px] text-white backdrop-blur-sm">{{ project.label }}</span>
              <span class="absolute right-5 top-5 text-[11px] tabular-nums text-white/80">{{ project.number }}</span>
              <span class="absolute bottom-5 right-5 inline-flex items-center gap-2 text-[11px] font-medium text-white">Смотреть кейс <ArrowUpRight :size="14" /></span>
            </div>
            <div class="flex items-start justify-between gap-6 pt-5 md:pt-6">
              <div class="min-w-0">
                <p class="eyebrow mb-2 text-muted">{{ project.category }}</p>
                <h3 class="text-[23px] font-medium tracking-[-0.06em] md:text-[26px]">{{ project.title }}</h3>
                <p class="mt-2 max-w-[460px] text-[13px] leading-[1.7] text-muted md:text-[14px]">{{ project.description }}</p>
              </div>
              <span class="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border hairline text-[#777772] transition-all duration-300 group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-white">
                <ArrowUpRight :size="16" :stroke-width="1.5" />
              </span>
            </div>
          </NuxtLink>

          <article
            v-else
            class="project-card group min-w-0"
            :class="index === 0 ? 'md:col-span-2' : ''"
          >
            <div class="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e9e9e3] transition-colors duration-300 group-hover:bg-[#e3e3dc]" :class="index === 0 ? 'md:aspect-[2.15/1]' : ''">
              <div class="absolute inset-4 border border-[#d5d5ce] md:inset-7" />
              <div class="relative max-w-[80%] text-center">
                <span class="eyebrow text-[#777772]">{{ project.category }}</span>
                <p class="mt-4 text-3xl font-medium tracking-[-0.07em] text-[#aaa9a1] md:text-5xl">{{ project.title }}</p>
                <p class="mt-4 text-[10px] uppercase tracking-[0.14em] text-[#92928b]">Превью проекта</p>
              </div>
              <span class="absolute bottom-5 left-5 rounded-full border border-[#d5d5ce] bg-[#f5f5f2] px-3 py-2 text-[10px] text-[#55554f]">{{ project.label }}</span>
              <span class="absolute right-5 top-5 text-[11px] tabular-nums text-[#777772]">{{ project.number }}</span>
            </div>
            <div class="flex items-start justify-between gap-6 pt-5 md:pt-6">
              <div class="min-w-0">
                <p class="eyebrow mb-2 text-muted">{{ project.category }}</p>
                <h3 class="text-[23px] font-medium tracking-[-0.06em] md:text-[26px]">{{ project.title }}</h3>
                <p class="mt-2 max-w-[460px] text-[13px] leading-[1.7] text-muted md:text-[14px]">{{ project.description }}</p>
              </div>
              <span class="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border hairline text-[#777772]">
                <ArrowUpRight :size="16" :stroke-width="1.5" />
              </span>
            </div>
          </article>
        </template>
      </div>
      <p class="mt-14 border-t hairline pt-5 text-[11px] leading-relaxed text-muted">
        MotoBind — мой собственный продукт. Остальные примеры — концепты для демонстрации подхода и возможностей.
      </p>
    </section>

    <section id="about" class="bg-[#eaeae4]">
      <div class="container-shell grid gap-10 py-20 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-28">
        <div>
          <p class="eyebrow mb-5 text-muted">03 / Обо мне</p>
          <h2 class="section-heading">Разработка<br />с пониманием<br /><span class="text-muted">задачи.</span></h2>
        </div>
        <div class="flex flex-col justify-between gap-10">
          <p class="max-w-[560px] text-[18px] leading-[1.65] tracking-[-0.025em] md:text-[22px]">
            Я веб-разработчик. Создаю сайты для бизнеса и визуально оформляю товары для маркетплейсов. Совмещаю техническую сторону и дизайн, чтобы результат был не только аккуратным, но и удобным для людей.
          </p>
          <div class="grid grid-cols-2 gap-6 border-t border-[#d3d3cc] pt-6">
            <div>
              <p class="eyebrow mb-3 text-muted">01 / По делу</p>
              <p class="text-[13px] leading-relaxed">Сначала разбираюсь в задаче, затем предлагаю подходящее решение.</p>
            </div>
            <div>
              <p class="eyebrow mb-3 text-muted">02 / Внимательно</p>
              <p class="text-[13px] leading-relaxed">Продумываю структуру, детали и то, как всё будет работать на практике.</p>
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
        <div class="mt-10 flex flex-wrap gap-3">
          <a
            href="https://t.me/griskyy"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-3 rounded-full bg-[#c7f34a] px-6 py-4 text-[13px] font-medium text-[#171717] transition-transform hover:translate-y-[-2px] hover:bg-[#d7ff68]"
          >
            Написать в Telegram <MoveUpRight :size="16" />
          </a>
          <a
            href="mailto:griskyy@yandex.ru"
            class="inline-flex items-center gap-2 rounded-full border hairline px-6 py-4 text-[13px] font-medium transition-colors hover:border-[#171717]"
          >
            Написать на почту
          </a>
        </div>
      </div>

      <div class="grid gap-8 pt-8 md:grid-cols-[1fr_1fr] md:items-end">
        <div class="flex flex-col gap-3 text-[13px]">
          <a href="https://t.me/griskyy" target="_blank" rel="noopener noreferrer" class="w-fit text-[#171717] transition-opacity hover:opacity-60">Telegram: @griskyy</a>
          <a href="mailto:griskyy@yandex.ru" class="w-fit text-muted transition-colors hover:text-[#171717]">griskyy@yandex.ru</a>
          <a href="mailto:grisky@icloud.com" class="w-fit text-muted transition-colors hover:text-[#171717]">grisky@icloud.com</a>
        </div>
        <div class="flex flex-col justify-between gap-5 text-[11px] text-muted md:items-end">
          <a href="#" class="text-[18px] font-semibold tracking-[-0.075em] text-[#171717]">GRISK.DEV</a>
          <p>Сайты и дизайн для бизнеса</p>
          <p>© {{ new Date().getFullYear() }} GRISK.DEV. Все права защищены.</p>
        </div>
      </div>
    </footer>
  </main>
</template>
