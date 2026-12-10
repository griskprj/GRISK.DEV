<script setup lang="ts">
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Wrench, Settings2, Disc3, Gauge,
  ClipboardCheck, MessageCircle, CarFront, ShieldCheck, Clock3, MapPin,
  Phone, ChevronDown,
} from 'lucide-vue-next'

useSeoMeta({
  title: 'GARAGE 27 — автосервис | GRISK.DEV',
  description: 'Концепт сайта независимого автосервиса GARAGE 27. Дизайн и разработка GRISK.DEV.',
})

const services = [
  { icon: Settings2, title: 'Диагностика', text: 'Проверка электронных систем и поиск причин неисправностей.' },
  { icon: Wrench, title: 'Техническое обслуживание', text: 'Замена технических жидкостей, фильтров и расходных материалов.' },
  { icon: Disc3, title: 'Тормозная система', text: 'Осмотр, обслуживание и замена элементов тормозной системы.' },
  { icon: Gauge, title: 'Подвеска и рулевое', text: 'Проверка ходовой части, поиск стуков и люфтов.' },
]

const steps = [
  { number: '01', title: 'Расскажите о проблеме', text: 'Опишите симптомы или укажите, какое обслуживание требуется.' },
  { number: '02', title: 'Согласуем осмотр', text: 'Обсудим удобное время и предварительный объём диагностики.' },
  { number: '03', title: 'Покажем результат', text: 'Объясним, что обнаружили, и согласуем работы до ремонта.' },
  { number: '04', title: 'Передадим автомобиль', text: 'Расскажем, что было сделано и на что обратить внимание дальше.' },
]

const faqs = [
  { q: 'Можно ли приехать только на диагностику?', a: 'Да. Диагностика может быть отдельной услугой. По её результатам вы получите объяснение найденных проблем и варианты дальнейших действий.' },
  { q: 'Согласовывается ли стоимость до ремонта?', a: 'Да. Сначала обсуждается перечень работ и их стоимость. Дополнительные работы не должны появляться без согласования.' },
  { q: 'Что делать, если проблема проявляется не постоянно?', a: 'При записи опишите условия, в которых появляется симптом: на холодном двигателе, при торможении, на неровностях или на определённой скорости.' },
  { q: 'Нужно ли заранее записываться?', a: 'Предварительная запись помогает согласовать время и не заставлять вас ждать. Для концепта предусмотрена заявка через контакты.' },
]
</script>

<template>
  <main class="min-h-screen bg-[#090d12] text-[#f4f5f2]">
    <header class="border-b border-white/10">
      <div class="mx-auto flex min-h-[76px] max-w-[1320px] items-center justify-between px-5 lg:px-8">
        <NuxtLink to="/" class="flex items-center gap-3">
          <span class="grid size-9 place-items-center rounded-lg bg-[#c7f34a] text-[#090d12]"><Wrench :size="19" /></span>
          <span class="leading-none"><span class="block text-[17px] font-bold tracking-[-0.06em]">GARAGE 27</span><span class="mt-1 block text-[8px] tracking-[0.24em] text-white/40">АВТОСЕРВИС</span></span>
        </NuxtLink>
        <nav class="hidden items-center gap-8 text-[12px] text-white/65 md:flex">
          <a href="#services" class="transition hover:text-[#c7f34a]">Услуги</a>
          <a href="#process" class="transition hover:text-[#c7f34a]">Как работаем</a>
          <a href="#faq" class="transition hover:text-[#c7f34a]">Вопросы</a>
          <a href="#contacts" class="transition hover:text-[#c7f34a]">Контакты</a>
        </nav>
        <a href="#contacts" class="rounded-md bg-[#c7f34a] px-4 py-3 text-[11px] font-semibold transition hover:bg-[#d7ff68]" style="color: #090d12 !important;">Оставить заявку <ArrowUpRight :size="14" class="ml-1 inline" /></a>
      </div>
    </header>

    <section class="relative overflow-hidden border-b border-white/10">
      <div class="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
        <div class="relative z-10">
          <p class="mb-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]"><span class="size-1.5 rounded-full bg-[#c7f34a]"></span> Независимый автосервис</p>
          <h1 class="max-w-[650px] text-[clamp(3.2rem,7vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.075em]">Ремонт без<br />неожиданностей<span class="text-[#c7f34a]">.</span></h1>
          <p class="mt-7 max-w-[460px] text-[15px] leading-7 text-white/55">Диагностика и обслуживание автомобиля с понятным объяснением работ и предварительным согласованием стоимости.</p>
          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contacts" class="inline-flex items-center gap-3 rounded-md bg-[#c7f34a] px-5 py-4 text-[12px] font-bold transition hover:bg-[#d7ff68]" style="color: #090d12 !important;">Записаться в сервис <ArrowRight :size="15" /></a>
            <a href="#services" class="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-4 text-[12px] text-white/80 transition hover:border-white/50">Наши услуги</a>
          </div>
          <div class="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-[11px] text-white/55">
            <span class="flex items-center gap-2"><ClipboardCheck :size="16" class="text-[#c7f34a]" /> Согласование до ремонта</span>
            <span class="flex items-center gap-2"><MessageCircle :size="16" class="text-[#c7f34a]" /> Объясняем без сложных терминов</span>
          </div>
        </div>

        <div class="relative min-h-[330px] overflow-hidden rounded-xl border border-white/10 bg-[#151c23] lg:min-h-[490px]">
          <div class="absolute inset-0" style="background: radial-gradient(ellipse at 68% 42%, rgba(199,243,74,.12), transparent 38%), linear-gradient(145deg,#202a32,#0d1218 68%);" />
          <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#090d12] to-transparent" />
          <div class="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-white/60"><span class="size-1.5 rounded-full bg-[#c7f34a]"></span> Рабочий подход</div>
          <div class="absolute bottom-7 left-7 right-7">
            <p class="text-[10px] uppercase tracking-[0.2em] text-[#c7f34a]">GARAGE 27 / сервис</p>
            <p class="mt-2 max-w-[390px] text-[clamp(1.7rem,3.2vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.055em]">Сначала находим причину. Затем предлагаем решение.</p>
          </div>
          <span class="absolute bottom-7 right-7 hidden text-[10px] tracking-[0.15em] text-white/30 sm:block">01 — 04</span>
        </div>
      </div>
    </section>

    <section id="services" class="mx-auto max-w-[1320px] px-5 py-20 lg:px-8 lg:py-28">
      <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]">Услуги</p><h2 class="text-4xl font-bold tracking-[-0.06em] md:text-6xl">Чем поможем</h2></div>
        <p class="max-w-[410px] text-[13px] leading-6 text-white/45">Основные работы по диагностике и обслуживанию автомобиля. Состав и стоимость определяются после осмотра.</p>
      </div>
      <div class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="(service, i) in services" :key="service.title" class="group rounded-lg border border-white/10 bg-[#10161d] p-6 transition hover:border-[#c7f34a]/50">
          <div class="flex items-center justify-between"><component :is="service.icon" :size="23" :stroke-width="1.6" class="text-[#c7f34a]" /><span class="text-[10px] text-white/30">0{{ i + 1 }}</span></div>
          <h3 class="mt-12 text-[17px] font-semibold tracking-[-0.03em]">{{ service.title }}</h3>
          <p class="mt-3 min-h-[66px] text-[12px] leading-5 text-white/45">{{ service.text }}</p>
          <a href="#contacts" class="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-[#c7f34a]">Уточнить детали <ArrowUpRight :size="13" /></a>
        </article>
      </div>
    </section>

    <section id="process" class="border-y border-white/10 bg-[#10161d]">
      <div class="mx-auto max-w-[1320px] px-5 py-20 lg:px-8 lg:py-24">
        <div class="max-w-[620px]"><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]">Порядок работы</p><h2 class="text-4xl font-bold leading-[1.02] tracking-[-0.06em] md:text-6xl">Вы понимаете,<br />что происходит с авто.</h2></div>
        <div class="mt-12 grid gap-0 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="step in steps" :key="step.number" class="border-b border-r border-white/10 p-6 lg:p-7">
            <span class="text-3xl font-bold tracking-[-0.06em] text-[#c7f34a]">{{ step.number }}</span>
            <h3 class="mt-8 text-[16px] font-semibold">{{ step.title }}</h3>
            <p class="mt-3 text-[12px] leading-5 text-white/45">{{ step.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="mx-auto grid max-w-[1320px] gap-8 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-28">
      <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]">Наш принцип</p><h2 class="text-4xl font-bold leading-[1.02] tracking-[-0.06em] md:text-6xl">Никаких работ<br />без вашего<br /><span class="text-[#c7f34a]">согласия.</span></h2></div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="rounded-lg border border-white/10 p-6"><ShieldCheck :size="22" class="text-[#c7f34a]" /><h3 class="mt-5 text-[16px] font-semibold">Прозрачная смета</h3><p class="mt-2 text-[12px] leading-5 text-white/45">Обсуждаем перечень работ и стоимость до того, как приступить к ремонту.</p></div>
        <div class="rounded-lg border border-white/10 p-6"><MessageCircle :size="22" class="text-[#c7f34a]" /><h3 class="mt-5 text-[16px] font-semibold">Понятное объяснение</h3><p class="mt-2 text-[12px] leading-5 text-white/45">Рассказываем, что обнаружили, почему это важно и какие есть варианты решения.</p></div>
        <div class="rounded-lg border border-white/10 p-6"><Clock3 :size="22" class="text-[#c7f34a]" /><h3 class="mt-5 text-[16px] font-semibold">Связь по ходу работ</h3><p class="mt-2 text-[12px] leading-5 text-white/45">Если появляются новые вопросы, сначала связываемся с вами, а не расширяем заказ самостоятельно.</p></div>
        <div class="rounded-lg border border-white/10 p-6"><CarFront :size="22" class="text-[#c7f34a]" /><h3 class="mt-5 text-[16px] font-semibold">Рекомендации по делу</h3><p class="mt-2 text-[12px] leading-5 text-white/45">Отделяем то, что требует внимания сейчас, от того, за чем можно просто наблюдать.</p></div>
      </div>
    </section>

    <section id="faq" class="border-y border-white/10 bg-[#10161d]">
      <div class="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-24">
        <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]">FAQ</p><h2 class="text-4xl font-bold tracking-[-0.06em] md:text-5xl">Частые вопросы</h2></div>
        <div class="divide-y divide-white/10 border-y border-white/10">
          <details v-for="faq in faqs" :key="faq.q" class="group py-5">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 text-[13px] font-medium"><span>{{ faq.q }}</span><ChevronDown :size="17" class="shrink-0 text-[#c7f34a] transition group-open:rotate-180" /></summary>
            <p class="max-w-[680px] pt-4 text-[12px] leading-6 text-white/50">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <section id="contacts" class="mx-auto max-w-[1320px] px-5 py-20 lg:px-8 lg:py-24">
      <div class="grid gap-8 rounded-xl border border-[#c7f34a]/25 bg-[#131b20] p-7 md:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div><p class="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c7f34a]">Запись в сервис</p><h2 class="max-w-[700px] text-4xl font-bold leading-[1.02] tracking-[-0.06em] md:text-6xl">Есть вопрос по автомобилю?</h2><p class="mt-5 max-w-[460px] text-[13px] leading-6 text-white/50">Свяжитесь с нами, чтобы обсудить проблему и договориться об осмотре.</p></div>
        <a href="/#contact" class="inline-flex items-center justify-center gap-3 rounded-md bg-[#c7f34a] px-6 py-4 text-[12px] font-bold transition hover:bg-[#d7ff68]" style="color: #090d12 !important;">Оставить заявку <ArrowRight :size="15" /></a>
      </div>
    </section>

    <footer class="border-t border-white/10">
      <div class="mx-auto flex max-w-[1320px] flex-col justify-between gap-5 px-5 py-8 text-[10px] text-white/40 sm:flex-row lg:px-8">
        <div class="font-bold tracking-[-0.04em] text-white">GARAGE 27 <span class="ml-2 font-normal text-white/35">АВТОСЕРВИС</span></div>
        <span>Концепт сайта автосервиса · GRISK.DEV</span>
        <NuxtLink to="/" class="text-white/65 hover:text-white">GRISK.DEV <ArrowUpRight :size="12" class="inline" /></NuxtLink>
      </div>
    </footer>
  </main>
</template>
