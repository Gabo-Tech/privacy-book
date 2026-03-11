<script setup lang="ts">
import { motion } from 'motion-v'

interface Props {
  content: {
    title: string
    subtitle: string
    lines: string[]
  }
}

defineProps<Props>()
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <div class="mx-auto grid w-full max-w-[1600px] gap-7 rounded-2xl border border-slate-800/90 bg-slate-950/70 p-6 md:p-8">
      <div>
        <h2 class="text-[clamp(1.5rem,3.5vw,2.4rem)] font-bold text-white">{{ content.title }}</h2>
        <p class="mt-2 text-slate-300">{{ content.subtitle }}</p>
      </div>
      <motion.ul
        :initial="{ opacity: 0, y: 24 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.2 }"
        :transition="{ staggerChildren: 0.12 }"
        class="space-y-2 rounded-xl border border-emerald-500/30 bg-slate-950 p-4 font-mono text-sm text-emerald-300"
      >
        <motion.li
          v-for="line in content.lines"
          :key="line"
          :initial="{ opacity: 0, x: -14 }"
          :whileInView="{ opacity: 1, x: 0 }"
          :viewport="{ once: true }"
          :transition="{ duration: 0.35 }"
        >
          {{ line }}
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
