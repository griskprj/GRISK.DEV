<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, Wrench, Settings2, Disc3, Gauge, ShieldCheck, Clock3, MoveUpRight } from 'lucide-vue-next'

useSeoMeta({
  title: 'GARAGE 27 — концепт сайта автосервиса | GRISK.DEV',
  description: 'Концепция сайта современной независимой автомастерской. Дизайн и разработка GRISK.DEV.',
})
const services = [
  { icon: Wrench, title: 'Диагностика', text: 'Поиск неисправностей и проверка основных систем автомобиля.' },
  { icon: Settings2, title: 'Ремонт и ТО', text: 'Регламентное обслуживание и ремонт узлов и агрегатов.' },
  { icon: Disc3, title: 'Тормозная система', text: 'Проверка, обслуживание и замена компонентов тормозной системы.' },
  { icon: Gauge, title: 'Подвеска', text: 'Диагностика ходовой части и работы по восстановлению.' },
]
</script>

<template>
  <main class="bg-[#111214] text-[#f3f2ee]">
    <header class="mx-auto max-w-[1440px] px-5 md:px-10">
      <div class="flex min-h-[82px] items-center justify-between border-b border-white/15">
        <NuxtLink to="/" class="text-[20px] font-semibold tracking-[-0.08em]">GRISK.DEV</NuxtLink>
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-[12px] text-white/55 transition-colors hover:text-white"><ArrowLeft :size="15" /> Все проекты</NuxtLink>
      </div>
    </header>

    <section class="relative overflow-hidden border-b border-white/10">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(215,75,43,0.22),transparent_42%)]" />
      <div class="relative mx-auto grid max-w-[1440px] gap-12 px-5 pb-24 pt-20 md:grid-cols-[1.1fr_0.9fr] md:items-end md:px-10 md:pb-32 md:pt-28">
        <div>
          <p class="mb-8 text-[10px] uppercase tracking-[0.24em] text-[#ef684b]">Independent automotive workshop · Concept</p>
          <h1 class="text-[clamp(4.5rem,12vw,11rem)] font-semibold leading-[0.78] tracking-[-0.105em]">GARAGE<br /><span class="text-[#ef684b]">27.</span></h1>
          <p class="mt-10 max-w-[470px] text-[16px] leading-[1.7] text-white/55 md:text-[18px]">Автосервис без лишних обещаний. Диагностика, обслуживание и ремонт с понятным объяснением каждой работы.</p>
        </div>
        <div class="relative flex min-h-[300px] items-end overflow-hidden border border-white/15 bg-[#1a1c1f] p-6 md:min-h-[440px] md:p-8">
          <div class="absolute inset-0 opacity-70" style="background: linear-gradient(135deg, transparent 30%, rgba(239,104,75,.16) 100%), repeating-linear-gradient(135deg, transparent 0 34px, rgba(255,255,255,.035) 35px 36px);" />
          <div class="absolute right-[-8%] top-[8%] text-[clamp(9rem,25vw,22rem)] font-black leading-none tracking-[-0.12em] text-white/[0.035]">27</div>
          <div class="relative">
            <p class="text-[10px] uppercase tracking-[0.2em] text-[#ef684b]">Технический подход</p>
            <p class="mt-3 max-w-[340px] text-[clamp(1.7rem,3vw,2.7rem)] font-medium leading-[1.05] tracking-[-0.06em]">Сначала разобраться. Потом ремонтировать.</p>
          </div>
          <span class="absolute right-6 top-6 text-[10px] tracking-[0.18em] text-white/35">G27 / 001</span>
        </div>
      </div>
      <div class="relative mx-auto grid max-w-[1440px] grid-cols-2 border-t border-white/10 px-5 md:grid-cols-4 md:px-10">
        <div class="border-r border-white/10 py-5 pr-4"><p class="text-[10px] text-white/35">01</p><p class="mt-2 text-[12px]">Диагностика</p></div>
        <div class="border-r border-white/10 py-5 pl-4 md:pl-6"><p class="text-[10px] text-white/35">02</p><p class="mt-2 text-[12px]">Обслуживание</p></div>
        <div class="border-r border-white/10 py-5 pr-4 md:pl-6"><p class="text-[10px] text-white/35">03</p><p class="mt-2 text-[12px]">Ремонт</p></div>
        <div class="py-5 pl-4 md:pl-6"><p class="text-[10px] text-white/35">04</p><p class="mt-2 text-[12px]">Контроль качества</p></div>
      </div>
    </section>

    <section class="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <div class="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <div><p class="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#ef684b]">01 / Направления</p><h2 class="text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.88] tracking-[-0.08em]">Что делаем<span class="text-white/30">.</span></h2></div>
        <p class="max-w-[470px] text-[14px] leading-[1.8] text-white/45">Основные направления мастерской — от первичной диагностики до обслуживания ключевых систем автомобиля.</p>
      </div>
      <div class="grid border-l border-t border-white/15 sm:grid-cols-2">
        <article v-for="(service, index) in services" :key="service.title" class="border-b border-r border-white/15 p-7 md:p-9">
          <div class="flex items-center justify-between"><component :is="service.icon" :size="23" :stroke-width="1.4" class="text-[#ef684b]" /><span class="text-[10px] text-white/30">0{{ index + 1 }}</span></div>
          <h3 class="mt-12 text-[25px] font-medium tracking-[-0.06em]">{{ service.title }}</h3>
          <p class="mt-3 max-w-[360px] text-[13px] leading-[1.7] text-white/45">{{ service.text }}</p>
        </article>
      </div>
    </section>

    <section class="border-y border-white/10 bg-[#191b1e]">
      <div class="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-28">
        <div><p class="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#ef684b]">02 / Подход</p><h2 class="text-[clamp(2.8rem,5.5vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.08em]">Понятно<br />на каждом<br /><span class="text-white/35">этапе.</span></h2></div>
        <div class="grid gap-8 sm:grid-cols-2">
          <div><ShieldCheck :size="22" class="text-[#ef684b]" /><h3 class="mt-5 text-[19px] font-medium">Согласование работ</h3><p class="mt-2 text-[13px] leading-[1.7] text-white/45">Объясняем, что требует внимания, и обсуждаем план до начала ремонта.</p></div>
          <div><Clock3 :size="22" class="text-[#ef684b]" /><h3 class="mt-5 text-[19px] font-medium">Без сюрпризов</h3><p class="mt-2 text-[13px] leading-[1.7] text-white/45">Держим клиента в курсе статуса и сообщаем, если по ходу работ обнаружилось что-то ещё.</p></div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <div class="flex flex-col justify-between gap-8 border border-white/15 p-7 md:flex-row md:items-end md:p-12">
        <div><p class="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#ef684b]">03 / Запись</p><h2 class="max-w-[700px] text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.88] tracking-[-0.08em]">Автомобиль<br />требует внимания?</h2><p class="mt-6 max-w-[440px] text-[13px] leading-[1.7] text-white/45">Оставьте заявку — обсудим симптомы и подскажем, с чего начать.</p></div>
        <a href="mailto:hello@garage27.example" class="inline-flex items-center gap-3 self-start rounded-full bg-[#ef684b] px-6 py-4 text-[12px] font-semibold text-[#111214] transition-transform hover:translate-y-[-2px] md:self-auto">Обсудить обслуживание <MoveUpRight :size="15" /></a>
      </div>
    </section>

    <footer class="border-t border-white/10">
      <div class="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-5 py-8 text-[10px] text-white/35 md:flex-row md:px-10"><span class="font-semibold tracking-[-0.06em] text-white">GARAGE 27</span><span>Концепт сайта автосервиса · GRISK.DEV</span><NuxtLink to="/" class="text-white/60 hover:text-white">GRISK.DEV <ArrowUpRight :size="12" class="inline" /></NuxtLink></div>
    </footer>
  </main>
</template>
