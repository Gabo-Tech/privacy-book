<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useHead } from '@unhead/vue'
import { motion } from 'motion-v'
import HeaderBar from '@/components/HeaderBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import TerminalSection from '@/components/TerminalSection.vue'
import BookShowcase from '@/components/BookShowcase.vue'
import PurchaseOptions from '@/components/PurchaseOptions.vue'
import BenefitsSection from '@/components/BenefitsSection.vue'
import TestimonialsSection from '@/components/TestimonialsSection.vue'
import FaqSection from '@/components/FaqSection.vue'
import FooterSection from '@/components/FooterSection.vue'
import MatrixBackground from '@/components/MatrixBackground.vue'
import Badge from '@/components/ui/Badge.vue'
import { useLanguage, type Language } from '@/composables/useLanguage'

const SITE_URL = 'https://digital-fortress.gabo.rocks'
const OFFICIAL_URL = 'https://digital-fortress.gabo.rocks/l/digital-fortress'
const ANON_URL = 'https://xmrbazaar.com/listing/UMqr'

const { language, messages, setLanguage, initLanguage } = useLanguage()
const showScan = ref(true)
const scanProgress = ref(0)
const showTip = ref(false)
let scanTimer = 0
let sequence = ''

const t = computed(() => messages.value[language.value])

function updateLanguage(next: Language) {
  setLanguage(next)
}

const schema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Book',
  name: 'Digital Fortress – How to Build Unbreakable Privacy & Security in the Age of Surveillance',
  author: {
    '@type': 'Person',
    name: 'Gabriel Clemente',
    alternateName: 'GABO',
  },
  description: t.value.seo.description,
  inLanguage: [
    'en',
    'es',
  ],
  offers: [
    {
      '@type': 'Offer',
      url: OFFICIAL_URL,
      availability: 'https://schema.org/InStock',
      category: 'DigitalBook',
    },
    {
      '@type': 'Offer',
      url: ANON_URL,
      availability: 'https://schema.org/InStock',
      category: 'DigitalBook',
      eligibleTransactionVolume: 'Monero',
    },
  ],
}))

useHead(() => ({
  title: t.value.seo.title,
  htmlAttrs: {
    lang: language.value,
  },
  bodyAttrs: {
    class: 'bg-slate-950 text-slate-100 antialiased',
  },
  meta: [
    { name: 'description', content: t.value.seo.description },
    { name: 'theme-color', content: '#020617' },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: t.value.seo.title },
    { property: 'og:description', content: t.value.seo.description },
    { property: 'og:url', content: SITE_URL },
    { property: 'twitter:card', content: 'summary_large_image' },
    { property: 'twitter:title', content: t.value.seo.title },
    { property: 'twitter:description', content: t.value.seo.description },
  ],
  link: [
    { rel: 'canonical', href: SITE_URL },
    { rel: 'alternate', hreflang: 'en', href: `${SITE_URL}/?lang=en` },
    { rel: 'alternate', hreflang: 'es', href: `${SITE_URL}/?lang=es` },
    { rel: 'alternate', hreflang: 'x-default', href: SITE_URL },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(schema.value),
    },
  ],
}))

onMounted(() => {
  initLanguage()

  scanTimer = window.setInterval(() => {
    scanProgress.value += 7
    if (scanProgress.value >= 100) {
      scanProgress.value = 100
      window.clearInterval(scanTimer)
      setTimeout(() => {
        showScan.value = false
      }, 200)
    }
  }, 85)

  window.addEventListener('keydown', onKeyDown)
})

const onKeyDown = (event: KeyboardEvent) => {
  sequence = `${sequence}${event.key.toLowerCase()}`.slice(-8)
  if (sequence.includes('fortress')) {
    showTip.value = true
    setTimeout(() => {
      showTip.value = false
    }, 2800)
  }
}

onUnmounted(() => {
  window.clearInterval(scanTimer)
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip bg-slate-950 text-slate-100">
    <MatrixBackground />

    <motion.div
      v-if="showScan"
      :initial="{ opacity: 1 }"
      :exit="{ opacity: 0 }"
      class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/96"
    >
      <div class="w-[min(92vw,520px)] rounded-xl border border-cyan-400/40 bg-slate-900/85 p-6">
        <p class="font-mono text-sm text-cyan-200">{{ t.extras.scan }}... {{ scanProgress }}%</p>
        <div class="mt-3 h-2 overflow-hidden rounded bg-slate-800">
          <div class="h-full bg-gradient-to-r from-cyan-400 to-lime-300 transition-all" :style="{ width: `${scanProgress}%` }" />
        </div>
      </div>
    </motion.div>

    <motion.div
      v-if="showTip"
      :initial="{ opacity: 0, y: 10 }"
      :animate="{ opacity: 1, y: 0 }"
      class="fixed bottom-4 right-4 z-50"
    >
      <Badge variant="matrix" class="max-w-xs px-3 py-2 text-left text-xs">
        {{ t.extras.easterEgg }}
      </Badge>
    </motion.div>

    <HeaderBar :language="language" :nav="t.nav" @update:language="updateLanguage" />
    <main>
      <HeroSection :content="t.hero" />
      <TerminalSection :content="t.terminal" />
      <BookShowcase :content="t.book" />
      <PurchaseOptions :content="t.purchase" />
      <BenefitsSection :content="t.benefits" />
      <TestimonialsSection :content="t.testimonials" />
      <FaqSection :content="t.faq" />
    </main>
    <FooterSection :language="language" :content="t.footer" :nav="t.nav" @update:language="updateLanguage" />
  </div>
</template>
