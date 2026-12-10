<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, Layers3, Ruler, Sparkles } from 'lucide-vue-next'

useSeoMeta({
  title: 'Дизайн карточек товара — кейс GRISK.DEV',
  description: 'Концепция инфографики для карточек маркетплейса: прозрачная двусторонняя клейкая лента.',
})
const slides = [
  { src: '/images/projects/marketplace/tape-01.webp', alt: 'Главная карточка прозрачной двусторонней ленты', title: 'Главная карточка', note: 'Первое знакомство с товаром и ключевыми параметрами' },
  { src: '/images/projects/marketplace/tape-02.webp', alt: 'Карточка с преимуществами двусторонней ленты', title: 'Преимущества', note: 'Визуальная подача свойств продукта' },
  { src: '/images/projects/marketplace/tape-03.webp', alt: 'Карточка совместимости ленты с поверхностями', title: 'Совместимость', note: 'Подходящие и неподходящие поверхности' },
  { src: '/images/projects/marketplace/tape-04.webp', alt: 'Карточка с пошаговой инструкцией применения ленты', title: 'Как использовать', note: 'Четыре шага от подготовки до фиксации' },
]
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
      <p class="eyebrow mb-8 text-muted">MARKETPLACE DESIGN / PRODUCT INFOGRAPHICS</p>
      <div class="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <p class="mb-5 text-[13px] font-medium text-[#7654e8]">Дизайн-концепция · 2026</p>
          <h1 class="max-w-[800px] text-[clamp(3.2rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.09em]">Карточки товара<span class="text-[#7654e8]">.</span></h1>
        </div>
        <div class="max-w-[510px] md:justify-self-end">
          <p class="text-[18px] leading-[1.65] tracking-[-0.025em] md:text-[21px]">
            Серия инфографики для прозрачной двусторонней клейкой ленты. Задача — показать сам продукт, объяснить его особенности и наглядно продемонстрировать применение.
          </p>
          <p class="mt-5 text-[12px] leading-[1.7] text-muted">Концепт оформления карточек. Не является подтверждением характеристик или результатов продаж.</p>
        </div>
      </div>

      <figure class="mt-16 overflow-hidden rounded-[4px] bg-[#111114] md:mt-24">
        <img src="/images/projects/marketplace/tape-01.webp" alt="Главная карточка прозрачной двусторонней ленты" class="mx-auto block max-h-[900px] w-full object-contain" fetchpriority="high" />
        <figcaption class="flex flex-col justify-between gap-2 px-5 py-4 text-[11px] text-white/55 sm:flex-row sm:items-center md:px-8">
          <span>Главная карточка товара</span>
          <span>Вертикальный формат · Инфографика</span>
        </figcaption>
      </figure>
    </section>

    <section class="border-y hairline">
      <div class="container-shell grid gap-10 py-16 md:grid-cols-3 md:gap-12 md:py-20">
        <div>
          <p class="eyebrow mb-3 text-muted">Тип проекта</p>
          <p class="text-[15px]">Концепция карточек маркетплейса</p>
        </div>
        <div>
          <p class="eyebrow mb-3 text-muted">Моя роль</p>
          <p class="text-[15px]">Структура, визуальная концепция и инфографика</p>
        </div>
        <div>
          <p class="eyebrow mb-3 text-muted">Инструмент</p>
          <p class="text-[15px]">Figma</p>
        </div>
      </div>
    </section>

    <section class="container-shell py-20 md:py-28">
      <div class="mb-12 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end md:gap-20">
        <div>
          <p class="eyebrow mb-5 text-muted">01 / Серия</p>
          <h2 class="section-heading">От первого взгляда до применения<span class="text-muted">.</span></h2>
        </div>
        <p class="max-w-[560px] text-[15px] leading-[1.8] text-muted">
          Каждый слайд отвечает на отдельный вопрос покупателя: что это за товар, чем он удобен, с какими поверхностями работает и как им пользоваться.
        </p>
      </div>

      <div class="grid gap-8 sm:grid-cols-2 md:gap-x-6 md:gap-y-12">
        <figure v-for="(slide, index) in slides" :key="slide.src" class="min-w-0">
          <div class="overflow-hidden rounded-[4px] border hairline bg-[#111114]">
            <img :src="slide.src" :alt="slide.alt" class="mx-auto block max-h-[760px] w-full object-contain" loading="lazy" />
          </div>
          <figcaption class="flex items-start justify-between gap-4 pt-4">
            <div>
              <p class="text-[17px] font-medium tracking-[-0.04em]">{{ slide.title }}</p>
              <p class="mt-1 text-[12px] leading-[1.6] text-muted">{{ slide.note }}</p>
            </div>
            <span class="eyebrow text-muted">0{{ index + 1 }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="bg-[#eaeae4]">
      <div class="container-shell py-20 md:py-28">
        <p class="eyebrow mb-5 text-muted">02 / Подход</p>
        <h2 class="section-heading mb-12">Логика серии<span class="text-muted">.</span></h2>
        <div class="grid gap-px bg-[#d3d3cc] md:grid-cols-3">
          <article class="bg-[#eaeae4] p-7 md:p-9">
            <Layers3 :size="23" :stroke-width="1.5" />
            <h3 class="mt-8 text-[22px] font-medium tracking-[-0.06em]">Единый стиль</h3>
            <p class="mt-3 text-[14px] leading-[1.75] text-muted">Общий графитовый фон, красные акценты и повторяющиеся элементы связывают слайды в одну серию.</p>
          </article>
          <article class="bg-[#eaeae4] p-7 md:p-9">
            <Sparkles :size="23" :stroke-width="1.5" />
            <h3 class="mt-8 text-[22px] font-medium tracking-[-0.06em]">Фокус на товаре</h3>
            <p class="mt-3 text-[14px] leading-[1.75] text-muted">Крупные изображения и короткие смысловые блоки помогают быстро считывать содержание.</p>
          </article>
          <article class="bg-[#eaeae4] p-7 md:p-9">
            <Ruler :size="23" :stroke-width="1.5" />
            <h3 class="mt-8 text-[22px] font-medium tracking-[-0.06em]">Понятная структура</h3>
            <p class="mt-3 text-[14px] leading-[1.75] text-muted">Слайды последовательно раскрывают характеристики, сценарии применения и инструкцию.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="container-shell py-20 md:py-28">
      <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p class="eyebrow mb-5 text-muted">03 / Результат</p>
          <h2 class="section-heading">Цельная визуальная история.</h2>
        </div>
        <div class="max-w-[650px]">
          <p class="text-[17px] leading-[1.8] text-muted">
            Получилась серия из четырёх связанных карточек: от презентации продукта до понятной инструкции. Такой подход помогает не перегружать один слайд и распределять информацию по логичным блокам.
          </p>
          <p class="mt-5 text-[13px] leading-[1.7] text-muted">
            Перед использованием в коммерческой публикации характеристики, совместимость и обещания необходимо сверить с данными производителя.
          </p>
        </div>
      </div>
    </section>

    <footer class="container-shell pb-16">
      <div class="flex flex-col justify-between gap-6 border-t hairline pt-8 md:flex-row md:items-center">
        <div>
          <p class="eyebrow mb-2 text-muted">Следующий проект</p>
          <NuxtLink to="/projects/motobind" class="text-[clamp(2rem,5vw,4rem)] font-medium tracking-[-0.07em]">MotoBind <ArrowUpRight class="inline" :size="24" /></NuxtLink>
        </div>
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-[13px] text-muted hover:text-black"><ArrowLeft :size="15" /> Вернуться на GRISK.DEV</NuxtLink>
      </div>
    </footer>
  </main>
</template>
