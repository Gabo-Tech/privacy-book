<script setup lang="ts">
import { motion } from 'motion-v'
import { CheckCircle2 } from 'lucide-vue-next'

interface Props {
  content: {
    title: string
    items: string[]
  }
}

defineProps<Props>()
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <div class="mx-auto w-full max-w-[1600px]">
      <h2 class="text-[clamp(1.4rem,3vw,2.2rem)] font-bold text-white">{{ content.title }}</h2>
      <motion.ul
        :initial="{ opacity: 0, y: 20 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.2 }"
        :transition="{ staggerChildren: 0.12 }"
        class="mt-6 grid gap-3 md:grid-cols-2"
      >
        <motion.li
          v-for="item in content.items"
          :key="item"
          :initial="{ opacity: 0, y: 14 }"
          :whileInView="{ opacity: 1, y: 0 }"
          class="rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-slate-200"
        >
          <div class="flex items-start gap-2">
            <CheckCircle2 class="mt-0.5 size-5 shrink-0 text-cyan-300" />
            <span>{{ item }}</span>
          </div>
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
