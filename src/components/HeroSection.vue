<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { motion } from 'motion-v'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'

const OFFICIAL_URL = 'https://digital-fortress.gabo.rocks/l/digital-fortress'
const ANON_URL = 'https://xmrbazaar.com/listing/UMqr'

interface Props {
  content: {
    badge: string
    title: string
    typed: string
    tagline: string
    primaryCta: string
    secondaryCta: string
    proof: string
  }
}

const props = defineProps<Props>()

const typedText = ref('')

onMounted(() => {
  let idx = 0
  const source = props.content.typed
  const timer = window.setInterval(() => {
    typedText.value = source.slice(0, idx)
    idx += 1
    if (idx > source.length) {
      window.clearInterval(timer)
    }
  }, 24)
})

const shouldBlink = computed(() => typedText.value.length < props.content.typed.length)
</script>

<template>
  <section class="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 lg:px-10 lg:pt-20">
    <div class="mx-auto grid w-full max-w-[1600px] gap-12 xl:grid-cols-[1.25fr_0.95fr] xl:items-center">
      <div class="space-y-7">
        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55 }"
          class="space-y-6"
        >
          <Badge>{{ content.badge }}</Badge>
          <h1 class="text-balance text-[clamp(2rem,6vw,5rem)] font-black leading-[1.05] tracking-tight text-white">
            {{ content.title }}
          </h1>
          <p class="min-h-24 text-pretty text-[clamp(1rem,2.2vw,1.6rem)] text-cyan-200/95">
            {{ typedText }}
            <span
              v-if="shouldBlink"
              class="ml-1 inline-block h-6 w-1 animate-pulse bg-cyan-300 align-middle"
              aria-hidden="true"
            />
          </p>
          <p class="max-w-3xl text-pretty text-base text-slate-300 sm:text-lg">
            {{ content.tagline }}
          </p>
        </motion.div>

        <motion.div
          :initial="{ opacity: 0, y: 18 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.55, delay: 0.2 }"
          class="flex flex-col gap-3 sm:flex-row"
        >
          <motion.div
            :whileHover="{ scale: 1.03 }"
            :whileTap="{ scale: 0.97 }"
            :transition="{ type: 'spring', stiffness: 260, damping: 16 }"
          >
            <Button as="a" :href="OFFICIAL_URL" target="_blank" rel="noopener noreferrer" size="lg">
              {{ content.primaryCta }}
            </Button>
          </motion.div>

          <motion.div
            :whileHover="{ scale: 1.03 }"
            :whileTap="{ scale: 0.97 }"
            :transition="{ type: 'spring', stiffness: 260, damping: 16 }"
          >
            <Button
              as="a"
              variant="matrix"
              :href="ANON_URL"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              {{ content.secondaryCta }}
            </Button>
          </motion.div>
        </motion.div>

        <p class="text-sm text-emerald-300/90">{{ content.proof }}</p>
      </div>

      <motion.div
        :initial="{ opacity: 0, rotateX: -8, y: 36 }"
        :animate="{ opacity: 1, rotateX: 0, y: 0 }"
        :transition="{ duration: 0.8, type: 'spring' }"
        class="mx-auto w-full max-w-md"
      >
        <div class="group relative rounded-2xl border border-cyan-400/40 bg-slate-900/70 p-6 shadow-[0_0_70px_rgba(34,211,238,0.22)]">
          <div class="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-400/35 via-violet-500/15 to-lime-400/25 opacity-0 blur-lg transition duration-300 group-hover:opacity-100" />
          <div class="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-xl border border-cyan-400/35 bg-gradient-to-br from-slate-950 to-slate-900 p-5">
            <p class="text-xs tracking-[0.25em] text-cyan-300/80">GABO</p>
            <h2 class="mt-4 text-3xl font-extrabold uppercase leading-tight text-white">Digital Fortress</h2>
            <p class="mt-4 text-sm text-slate-300">Privacy & Security in the Age of Surveillance</p>
            <div class="mt-8 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <p class="mt-6 text-sm text-lime-300">UNBREAKABLE DEFENSE PLAYBOOK</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
</template>
