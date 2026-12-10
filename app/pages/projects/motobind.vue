<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, Wrench, BookOpen, GraduationCap, Gauge, ShieldCheck } from 'lucide-vue-next'

useSeoMeta({
  title: 'MotoBind — кейс GRISK.DEV',
  description: 'Разработка MotoBind — платформы для управления мотоциклом, обслуживания и технических знаний.',
})
</script>

<template>
  <main>
    <header class="container-shell">
      <div class="flex min-h-[88px] items-center justify-between border-b hairline">
        <NuxtLink to="/" class="text-[22px] font-semibold tracking-[-0.08em]">GRISK.DEV</NuxtLink>
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-black">
          <ArrowLeft :size="15" /> Все проекты
        </NuxtLink>
      </div>
    </header>

    <section class="container-shell pb-20 pt-20 md:pb-28 md:pt-28">
      <p class="eyebrow mb-8 text-muted">PRODUCT DEVELOPMENT / FULLSTACK</p>
      <div class="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <p class="mb-5 text-[13px] font-medium text-[#7654e8]">Личный продукт · 2026</p>
          <h1 class="text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.82] tracking-[-0.095em]">MotoBind<span class="text-[#7654e8]">.</span></h1>
        </div>
        <div class="max-w-[510px] md:justify-self-end">
          <p class="text-[18px] leading-[1.65] tracking-[-0.025em] md:text-[21px]">
            Пространство, в котором мотоциклист может следить за своим мотоциклом, обслуживанием и получать полезные технические знания.
          </p>
          <a href="https://motobind.ru/" target="_blank" rel="noopener noreferrer" class="mt-7 inline-flex items-center gap-3 rounded-full bg-[#7654e8] px-6 py-4 text-[13px] font-semibold !text-white transition-transform hover:translate-y-[-2px]" style="color: #ffffff !important;">
            Открыть MotoBind <ArrowUpRight :size="16" />
          </a>
        </div>
      </div>

      <figure class="mt-16 overflow-hidden rounded-[4px] bg-[#101014] md:mt-24">
        <img
          src="/images/projects/motobind/landing.webp"
          alt="Главная страница MotoBind"
          class="block h-auto w-full"
          fetchpriority="high"
        />
        <figcaption class="flex flex-col justify-between gap-2 px-5 py-4 text-[11px] text-white/55 sm:flex-row sm:items-center md:px-8">
          <span>Главная страница MotoBind</span>
          <span>Реальный интерфейс продукта</span>
        </figcaption>
      </figure>
    </section>

    <section class="border-y hairline">
      <div class="container-shell grid gap-10 py-16 md:grid-cols-3 md:gap-12 md:py-20">
        <div>
          <p class="eyebrow mb-3 text-muted">Тип проекта</p>
          <p class="text-[15px]">Собственный веб-продукт</p>
        </div>
        <div>
          <p class="eyebrow mb-3 text-muted">Моя роль</p>
          <p class="text-[15px]">Идея, проектирование и fullstack-разработка</p>
        </div>
        <div>
          <p class="eyebrow mb-3 text-muted">Технологии</p>
          <p class="text-[15px]">Nuxt · Vue · TypeScript · Flask · PostgreSQL</p>
        </div>
      </div>
    </section>

    <section class="container-shell py-20 md:py-28">
      <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p class="eyebrow mb-5 text-muted">01 / Задача</p>
          <h2 class="section-heading">Больше, чем журнал обслуживания.</h2>
        </div>
        <div class="max-w-[650px]">
          <p class="text-[17px] leading-[1.8] text-muted">
            MotoBind задуман как единое пространство для повседневной жизни мотоциклиста. Вместо разрозненных заметок и сохранённых инструкций — гараж, история работ, планирование обслуживания и база технических материалов.
          </p>
        </div>
      </div>
    </section>

    <section class="container-shell py-20 md:py-28">
      <div class="mb-12 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
        <div>
          <p class="eyebrow mb-5 text-muted">02 / Интерфейс</p>
          <h2 class="section-heading">Продукт в деталях<span class="text-muted">.</span></h2>
        </div>
        <p class="max-w-[560px] text-[15px] leading-[1.8] text-muted">
          Основные разделы MotoBind: личный гараж, база технических руководств и обучающие материалы. Это не макеты — на изображениях показан интерфейс работающего продукта.
        </p>
      </div>

      <div class="space-y-12 md:space-y-16">
        <figure>
          <div class="overflow-hidden rounded-[4px] border hairline bg-[#111216]">
            <img src="/images/projects/motobind/garage.webp" alt="Личный гараж MotoBind с информацией о мотоцикле и ближайших работах" class="block h-auto w-full" loading="lazy" />
          </div>
          <figcaption class="flex flex-col gap-2 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span class="text-[17px] font-medium tracking-[-0.04em]">Личный гараж и обслуживание</span>
            <span class="text-[12px] text-muted">Пробег · История работ · Напоминания</span>
          </figcaption>
        </figure>

        <div class="grid gap-8 md:grid-cols-2 md:gap-6">
          <figure>
            <div class="aspect-[16/9] overflow-hidden rounded-[4px] border hairline bg-[#111216]">
              <img src="/images/projects/motobind/manuals.webp" alt="Раздел технических мануалов MotoBind" class="block h-full w-full object-contain" loading="lazy" />
            </div>
            <figcaption class="pt-4">
              <span class="text-[17px] font-medium tracking-[-0.04em]">База мануалов</span>
              <p class="mt-1 text-[12px] text-muted">Руководства по обслуживанию и ремонту</p>
            </figcaption>
          </figure>
          <figure>
            <div class="aspect-[16/9] overflow-hidden rounded-[4px] border hairline bg-[#111216]">
              <img src="/images/projects/motobind/learning.webp" alt="Обучающая статья в MotoBind" class="block h-full w-full object-contain" loading="lazy" />
            </div>
            <figcaption class="pt-4">
              <span class="text-[17px] font-medium tracking-[-0.04em]">Обучающие материалы</span>
              <p class="mt-1 text-[12px] text-muted">Статьи и технические знания для мотоциклистов</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="bg-[#eaeae4]">
      <div class="container-shell py-20 md:py-28">
        <p class="eyebrow mb-5 text-muted">03 / Возможности</p>
        <h2 class="section-heading mb-12">Что умеет MotoBind<span class="text-muted">.</span></h2>
        <div class="grid gap-px bg-[#d3d3cc] md:grid-cols-2">
          <article class="bg-[#eaeae4] p-7 md:p-10">
            <Gauge :size="24" :stroke-width="1.5" />
            <h3 class="mt-8 text-[25px] font-medium tracking-[-0.06em]">Личный гараж</h3>
            <p class="mt-3 max-w-[420px] text-[14px] leading-[1.75] text-muted">Карточки мотоциклов, пробег, история и состояние обслуживания в одном месте.</p>
          </article>
          <article class="bg-[#eaeae4] p-7 md:p-10">
            <Wrench :size="24" :stroke-width="1.5" />
            <h3 class="mt-8 text-[25px] font-medium tracking-[-0.06em]">Обслуживание</h3>
            <p class="mt-3 max-w-[420px] text-[14px] leading-[1.75] text-muted">Учёт выполненных работ, расходов и планирование следующих задач по пробегу.</p>
          </article>
          <article class="bg-[#eaeae4] p-7 md:p-10">
            <BookOpen :size="24" :stroke-width="1.5" />
            <h3 class="mt-8 text-[25px] font-medium tracking-[-0.06em]">База мануалов</h3>
            <p class="mt-3 max-w-[420px] text-[14px] leading-[1.75] text-muted">Подбор технических руководств и инструкций по обслуживанию и ремонту.</p>
          </article>
          <article class="bg-[#eaeae4] p-7 md:p-10">
            <GraduationCap :size="24" :stroke-width="1.5" />
            <h3 class="mt-8 text-[25px] font-medium tracking-[-0.06em]">Обучение</h3>
            <p class="mt-3 max-w-[420px] text-[14px] leading-[1.75] text-muted">Обучающие материалы и статьи, которые помогают лучше понимать технику и езду.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="container-shell py-20 md:py-28">
      <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p class="eyebrow mb-5 text-muted">04 / Реализация</p>
          <h2 class="section-heading">От идеи до работающего продукта.</h2>
        </div>
        <div class="max-w-[650px]">
          <p class="text-[17px] leading-[1.8] text-muted">
            Я отвечаю за разработку MotoBind как целостной системы: интерфейс, клиентскую логику, серверную часть, работу с данными и развёртывание. Это позволяет учитывать весь путь пользователя — от добавления мотоцикла до планирования его обслуживания.
          </p>
          <div class="mt-8 flex flex-wrap gap-2">
            <span v-for="tech in ['Nuxt', 'Vue 3', 'TypeScript', 'Flask', 'PostgreSQL', 'REST API']" :key="tech" class="rounded-full border hairline px-4 py-2 text-[12px] text-muted">{{ tech }}</span>
          </div>
          <div class="mt-10 flex items-start gap-3 border-t hairline pt-6">
            <ShieldCheck class="mt-0.5 shrink-0" :size="18" />
            <p class="text-[13px] leading-[1.7] text-muted">Кейс основан на реальном личном проекте. Здесь не используются вымышленные показатели аудитории или коммерческих результатов.</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="container-shell pb-16">
      <div class="flex flex-col justify-between gap-6 border-t hairline pt-8 md:flex-row md:items-center">
        <div>
          <p class="eyebrow mb-2 text-muted">Попробовать продукт</p>
          <a href="https://motobind.ru/" target="_blank" rel="noopener noreferrer" class="text-[clamp(2rem,5vw,4rem)] font-medium tracking-[-0.07em]">motobind.ru <ArrowUpRight class="inline" :size="24" /></a>
        </div>
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-[13px] text-muted hover:text-black"><ArrowLeft :size="15" /> Вернуться на GRISK.DEV</NuxtLink>
      </div>
    </footer>
  </main>
</template>
