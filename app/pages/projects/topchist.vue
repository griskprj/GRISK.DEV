<script setup lang="ts">
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Droplets, Sparkles, ShieldCheck, CarFront, Instagram, MapPin, Phone,
} from 'lucide-vue-next'

useSeoMeta({
  title: 'TOPCHIST — детейлинг и уход за автомобилем | Концепт GRISK.DEV',
  description: 'Концепция сайта Topchist Detailing: полировка кузова, химчистка салона и уход за автомобилем.',
})

const services = [
  {
    number: '01',
    title: 'Полировка кузова',
    description: 'Работа с внешним видом лакокрасочного покрытия и возвращение кузову ухоженного вида.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Химчистка салона',
    description: 'Очистка интерьера автомобиля от повседневных и сложных загрязнений.',
    icon: Droplets,
  },
  {
    number: '03',
    title: 'Предпродажная подготовка',
    description: 'Комплексный уход за автомобилем перед тем, как показать его будущему владельцу.',
    icon: CarFront,
  },
]

const principles = [
  'Обсуждаем задачу до начала работ',
  'Подбираем решение под состояние автомобиля',
  'Показываем результат, а не обещаем невозможное',
]
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#101110] text-[#f3f1e9]">
    <header class="relative z-20 border-b border-white/10">
      <div class="mx-auto flex min-h-[78px] max-w-[1360px] items-center justify-between px-5 lg:px-10">
        <a href="#" class="flex items-center gap-3" aria-label="TOPCHIST — главная">
          <span class="grid size-9 place-items-center rounded-full border border-[#d6ff4f] text-[#d6ff4f]"><Sparkles :size="17" /></span>
          <span class="text-[17px] font-semibold tracking-[-0.06em]">TOPCHIST<span class="text-[#d6ff4f]">.</span></span>
        </a>
        <nav class="hidden items-center gap-8 text-[11px] uppercase tracking-[0.12em] text-white/60 md:flex">
          <a href="#services" class="transition hover:text-[#d6ff4f]">Услуги</a>
          <a href="#approach" class="transition hover:text-[#d6ff4f]">Подход</a>
          <a href="#contacts" class="transition hover:text-[#d6ff4f]">Контакты</a>
        </nav>
        <a href="#contacts" class="inline-flex items-center gap-2 rounded-full bg-[#d6ff4f] px-5 py-3 text-[11px] font-semibold" style="color:#101110 !important">
          Связаться <ArrowUpRight :size="14" />
        </a>
      </div>
    </header>

    <section class="relative border-b border-white/10">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(214,255,79,0.12),transparent_35%),linear-gradient(115deg,#101110_15%,#1b211a_65%,#111411)]" />
      <div class="relative mx-auto grid max-w-[1360px] gap-12 px-5 pb-16 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10 lg:pb-24 lg:pt-24">
        <div class="relative z-10">
          <p class="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#d6ff4f]"><span class="h-px w-8 bg-[#d6ff4f]" /> Детейлинг и уход за автомобилем</p>
          <h1 class="max-w-[720px] text-[clamp(3.6rem,8vw,7.8rem)] font-semibold leading-[0.86] tracking-[-0.09em]">Чистота<br />в каждой<br /><span class="text-[#d6ff4f]">детали.</span></h1>
          <p class="mt-8 max-w-[420px] text-[14px] leading-7 text-white/55">Профессиональный уход за автомобилем: от чистого салона до ухоженного кузова. Подбираем решение под состояние и задачи вашего авто.</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a href="#services" class="inline-flex items-center gap-3 rounded-full bg-[#d6ff4f] px-6 py-4 text-[12px] font-semibold" style="color:#101110 !important">Выбрать услугу <ArrowDown :size="15" /></a>
            <a href="#contacts" class="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-[12px] font-medium text-white/85 transition hover:border-[#d6ff4f]">Контакты <ArrowUpRight :size="14" /></a>
          </div>
          <div class="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.12em] text-white/45">
            <span>Уход за кузовом</span><span>Чистота салона</span><span>Детальный подход</span>
          </div>
        </div>

        <div class="relative min-h-[390px] overflow-hidden rounded-[2px] border border-white/10 bg-[#252a22] lg:min-h-[590px]">
          <div class="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,.08),rgba(0,0,0,.55)),radial-gradient(ellipse_at_50%_42%,#596052_0%,#252a22_42%,#111411_78%)]" />
          <div class="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#101110] via-[#101110]/20 to-transparent" />
          <div class="absolute left-7 top-7 text-[9px] uppercase tracking-[0.2em] text-white/45">Уход, который заметен</div>
          <div class="absolute bottom-8 left-7 right-7 flex items-end justify-between gap-5">
            <div><p class="text-[10px] uppercase tracking-[0.18em] text-[#d6ff4f]">TOPCHIST DETAILING</p><p class="mt-3 max-w-[360px] text-3xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-4xl">Автомобиль заслуживает внимания.</p></div>
            <span class="hidden text-[10px] tracking-[0.15em] text-white/35 sm:block">MOSCOW / 01</span>
          </div>
          <div class="absolute right-7 top-7 h-20 w-20 rounded-full border border-[#d6ff4f]/35" />
          <div class="absolute right-[4.1rem] top-[4.1rem] h-2 w-2 rounded-full bg-[#d6ff4f]" />
        </div>
      </div>
    </section>

    <section id="services" class="mx-auto max-w-[1360px] px-5 py-20 lg:px-10 lg:py-28">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p class="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#d6ff4f]">01 / Направления работы</p><h2 class="text-5xl font-semibold leading-[0.9] tracking-[-0.075em] md:text-7xl">Уход без<br />лишнего.</h2></div>
        <p class="max-w-[390px] text-[13px] leading-6 text-white/45">Основные услуги студии — для чистоты, аккуратного внешнего вида и подготовки автомобиля к продаже.</p>
      </div>
      <div class="mt-12 grid border-l border-t border-white/15 md:grid-cols-3">
        <article v-for="service in services" :key="service.number" class="group flex min-h-[300px] flex-col border-b border-r border-white/15 p-7 transition-colors hover:bg-white/[0.03] md:p-8">
          <div class="flex items-center justify-between"><component :is="service.icon" :size="23" :stroke-width="1.4" class="text-[#d6ff4f]" /><span class="text-[10px] text-white/30">{{ service.number }}</span></div>
          <div class="mt-auto pt-16"><h3 class="text-2xl font-medium tracking-[-0.055em]">{{ service.title }}</h3><p class="mt-4 max-w-[330px] text-[12px] leading-6 text-white/45">{{ service.description }}</p></div>
        </article>
      </div>
    </section>

    <section class="border-y border-white/10 bg-[#191d18]">
      <div class="mx-auto grid max-w-[1360px] gap-10 px-5 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:px-10 lg:py-24">
        <div><p class="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#d6ff4f]">02 / Результат в деталях</p><h2 class="text-5xl font-semibold leading-[0.9] tracking-[-0.075em] md:text-7xl">Важен не<br />только блеск.</h2><p class="mt-7 max-w-[390px] text-[13px] leading-6 text-white/45">Хороший уход — это внимание к материалам, поверхностям и мелочам, которые формируют общее впечатление от автомобиля.</p></div>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex min-h-[220px] flex-col justify-between border border-white/10 bg-[#252a22] p-5 sm:min-h-[290px]"><span class="text-[9px] uppercase tracking-[0.16em] text-white/40">01 / Интерьер</span><div><Droplets :size="24" class="text-[#d6ff4f]" /><p class="mt-4 text-xl font-medium tracking-[-0.05em]">Чистый салон</p></div></div>
          <div class="mt-8 flex min-h-[220px] flex-col justify-between border border-white/10 bg-[#20251e] p-5 sm:min-h-[290px]"><span class="text-[9px] uppercase tracking-[0.16em] text-white/40">02 / Экстерьер</span><div><Sparkles :size="24" class="text-[#d6ff4f]" /><p class="mt-4 text-xl font-medium tracking-[-0.05em]">Ухоженный кузов</p></div></div>
        </div>
      </div>
    </section>

    <section id="approach" class="mx-auto grid max-w-[1360px] gap-12 px-5 py-20 lg:grid-cols-[1fr_1fr] lg:px-10 lg:py-28">
      <div><p class="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#d6ff4f]">03 / Подход</p><h2 class="text-5xl font-semibold leading-[0.9] tracking-[-0.075em] md:text-7xl">Аккуратная<br />работа. Честный<br /><span class="text-[#d6ff4f]">результат.</span></h2></div>
      <div class="flex flex-col justify-center">
        <p class="max-w-[480px] text-[16px] leading-7 text-white/65">Каждый автомобиль приезжает со своей историей и задачей. Поэтому сначала важно понять, что нужно именно ему, а уже после — выбирать подходящий уход.</p>
        <ul class="mt-9 divide-y divide-white/15 border-y border-white/15">
          <li v-for="(item, i) in principles" :key="item" class="flex items-center gap-4 py-5 text-[13px]"><Check :size="16" class="shrink-0 text-[#d6ff4f]" /><span>{{ item }}</span><span class="ml-auto text-[10px] text-white/30">0{{ i + 1 }}</span></li>
        </ul>
      </div>
    </section>

    <section id="contacts" class="border-y border-white/10 bg-[#d6ff4f] text-[#101110]">
      <div class="mx-auto grid max-w-[1360px] gap-10 px-5 py-16 md:grid-cols-[1fr_auto] md:items-end lg:px-10 lg:py-20">
        <div><p class="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-black/55">04 / Контакты</p><h2 class="max-w-[760px] text-5xl font-semibold leading-[0.9] tracking-[-0.075em] md:text-7xl">Пора уделить<br />внимание авто.</h2><p class="mt-6 max-w-[420px] text-[13px] leading-6 text-black/65">Свяжитесь со студией, чтобы обсудить задачу и узнать подробности об услугах.</p></div>
        <div class="flex flex-col gap-3 text-[13px]">
          <a href="tel:+79269099445" class="inline-flex items-center gap-3 border-b border-black/25 py-3 font-semibold"><Phone :size="16" /> +7 926 909-94-45 <ArrowUpRight :size="14" class="ml-auto" /></a>
          <a href="https://yandex.ru/maps/org/topchist_deteyling/11824109301/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 border-b border-black/25 py-3"><MapPin :size="16" /> Москва, Сигнальный проезд, 18 <ArrowUpRight :size="14" class="ml-auto" /></a>
        </div>
      </div>
    </section>

    <footer class="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 px-5 py-7 text-[10px] text-white/35 sm:flex-row lg:px-10">
      <span class="text-[15px] font-semibold tracking-[-0.06em] text-white">TOPCHIST<span class="text-[#d6ff4f]">.</span></span>
      <span>Концепт сайта · GRISK.DEV</span>
      <a href="/" class="transition hover:text-white">GRISK.DEV <ArrowUpRight :size="12" class="inline" /></a>
    </footer>
  </main>
</template>