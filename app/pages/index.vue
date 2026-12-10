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
    type: 'web',
    visual: 'garage',
    label: 'Концепт сайта',
  },
  {
    number: '02',
    category: 'WEB DESIGN / DEVELOPMENT',
    title: 'Строительная компания',
    description: 'Цифровая презентация услуг и реализованных проектов.',
    type: 'web',
    visual: 'architecture',
    label: 'Концепт сайта',
  },
  {
    number: '03',
    category: 'MARKETPLACE DESIGN',
    title: 'Мотоэкипировка',
    description: 'Инфографика товара с акцентом на детали и характеристики.',
    type: 'design',
    visual: 'moto',
    label: 'Концепт карточки',
  },
]
</script>

<template>
  <main>
    <header class="container-shell">
      <div class="flex h-[76px] items-center justify-between border-b hairline">
        <a href="#" class="text-[21px] font-semibold tracking-[-0.075em]" aria-label="GRISK.DEV — на главную">
          GRISK.DEV<span class="text-[#92928b]">®</span>
        </a>

        <nav class="hidden items-center gap-8 text-[13px] text-muted md:flex" aria-label="Основная навигация">
          <a href="#services" class="transition-colors hover:text-black">Услуги</a>
          <a href="#projects" class="transition-colors hover:text-black">Работы</a>
          <a href="#about" class="transition-colors hover:text-black">Обо мне</a>
        </nav>

        <a
          href="#contact"
          class="inline-flex items-center gap-2 rounded-full border border-[#171717] px-4 py-2.5 text-[12px] font-medium transition-colors hover:bg-[#171717] hover:text-white"
        >
          Обсудить проект <MoveUpRight :size="14" :stroke-width="1.7" />
        </a>
      </div>
    </header>

    <section class="container-shell pb-24 pt-20 md:pb-32 md:pt-28">
      <div class="mb-8 flex items-center gap-3">
        <span class="h-2 w-2 rounded-full bg-[#9bdc55]" />
        <p class="eyebrow text-muted">Независимая digital-практика · Работаю над проектами</p>
      </div>

      <h1 class="display-heading max-w-[1080px]">
        Цифровые решения
        <span class="block text-[#92928b]">для вашего бизнеса.</span>
      </h1>

      <div class="mt-12 flex flex-col justify-between gap-8 border-t hairline pt-6 md:mt-16 md:flex-row md:items-end">
        <p class="max-w-[440px] text-[16px] leading-[1.65] text-muted md:text-[18px]">
          Разрабатываю современные сайты и создаю визуальный контент, который помогает бизнесу выглядеть убедительно и выделяться.
        </p>

        <a href="#projects" class="group inline-flex items-center gap-3 text-[13px] font-medium">
          Смотреть работы
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#b7f36b] transition-transform group-hover:translate-x-1 group-hover:translate-y-1">
            <ArrowDownRight :size="18" :stroke-width="1.6" />
          </span>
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
            class="relative aspect-[4/3] overflow-hidden bg-[#e8e8e2]"
            :class="index === 0 ? 'md:aspect-[2.05/1]' : ''"
          >
            <div v-if="project.visual === 'garage'" class="absolute inset-0 bg-[#242724]">
              <div class="absolute inset-0 opacity-60" style="background: radial-gradient(ellipse at 70% 45%, #788078 0%, transparent 42%), linear-gradient(115deg, #171a18 10%, #3b403b 55%, #1d211e 100%)" />
              <div class="absolute bottom-[12%] left-[8%] right-[8%] h-[28%] border-t border-white/20 bg-black/20" />
              <div class="absolute bottom-[16%] left-[22%] h-[20%] w-[52%] rounded-t-[45%] border border-white/20 bg-[#333a35] shadow-2xl" />
              <div class="absolute left-[12%] top-[12%] text-white">
                <p class="eyebrow text-white/55">AUTOMOTIVE CARE / 01</p>
                <p class="mt-4 text-4xl font-medium tracking-[-0.07em] md:text-6xl">FORMA<span class="text-[#b7f36b]">.</span></p>
              </div>
              <p class="absolute bottom-[8%] right-[8%] text-[10px] tracking-[0.18em] text-white/55">SERVICE · DETAILING · CARE</p>
            </div>

            <div v-else-if="project.visual === 'architecture'" class="absolute inset-0 bg-[#d9d9d1]">
              <div class="absolute inset-0" style="background: linear-gradient(135deg, #eeeee7 0%, #c4c6bc 100%)" />
              <div class="absolute bottom-0 right-[12%] top-[12%] w-[45%] bg-[#979e91]">
                <div class="absolute inset-y-0 left-[14%] w-px bg-white/40" />
                <div class="absolute inset-y-0 right-[14%] w-px bg-white/40" />
                <div class="absolute inset-x-0 top-[30%] h-px bg-white/40" />
              </div>
              <div class="absolute bottom-0 left-[8%] h-[60%] w-[30%] bg-[#f5f5f0] shadow-xl">
                <div class="absolute inset-x-0 top-[25%] h-px bg-[#c4c6bc]" />
                <div class="absolute inset-x-0 top-[55%] h-px bg-[#c4c6bc]" />
              </div>
              <div class="absolute left-[8%] top-[10%]">
                <p class="eyebrow text-[#686d64]">BUILDING / SPACES</p>
                <p class="mt-4 text-4xl font-medium tracking-[-0.08em] text-[#22251f] md:text-5xl">FORMA<br />BUILD</p>
              </div>
            </div>

            <div v-else class="absolute inset-0 bg-[#e2ded6]">
              <div class="absolute inset-0" style="background: radial-gradient(circle at 50% 45%, #f7f5ef 0%, #d7d0c4 78%)" />
              <div class="absolute left-[28%] top-[18%] h-[64%] w-[44%] rotate-[-9deg] rounded-[30%_30%_18%_18%] border border-[#4c4a43]/30 bg-[#292d2b] shadow-2xl">
                <div class="absolute inset-x-[12%] top-[12%] h-[27%] rounded-[35%] border border-white/20 bg-[#454b46]" />
                <div class="absolute bottom-[13%] left-[16%] right-[16%] h-[18%] rounded-md border border-white/15 bg-[#1a1c1b]" />
              </div>
              <p class="absolute left-[8%] top-[9%] eyebrow text-[#646159]">RIDE EQUIPMENT / 03</p>
              <p class="absolute bottom-[9%] left-[8%] text-2xl font-medium tracking-[-0.06em] text-[#24241f]">MOVE LIGHT.</p>
            </div>

            <span class="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1.5 text-[10px] text-[#242424] backdrop-blur">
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
          class="mt-10 inline-flex items-center gap-3 rounded-full bg-[#171717] px-6 py-4 text-[13px] font-medium text-white transition-transform hover:translate-y-[-2px]"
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
