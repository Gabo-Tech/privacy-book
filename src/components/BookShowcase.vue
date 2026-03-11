<script setup lang="ts">
import { ref } from 'vue'
import { motion } from 'motion-v'
import { ShieldCheck, Fingerprint, LockKeyhole, ScanSearch } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'

interface Props {
  content: {
    title: string
    description: string
    points: string[]
  }
}

const props = defineProps<Props>()

const rotateX = ref(0)
const rotateY = ref(0)

function onMove(event: MouseEvent) {
  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  rotateY.value = ((x / rect.width) - 0.5) * 10
  rotateX.value = ((y / rect.height) - 0.5) * -10
}

function onLeave() {
  rotateX.value = 0
  rotateY.value = 0
}

const icons = [ShieldCheck, Fingerprint, LockKeyhole, ScanSearch]
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <div class="mx-auto w-full max-w-[1600px]">
      <motion.div
        :initial="{ opacity: 0, y: 28 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.25 }"
        :transition="{ duration: 0.55 }"
      >
        <Card
          class="grid gap-6 border-cyan-400/30 bg-gradient-to-br from-slate-900/90 to-slate-950/80 p-2 lg:grid-cols-[0.95fr_1.05fr]"
          @mousemove="onMove"
          @mouseleave="onLeave"
        >
          <CardContent class="p-4 sm:p-6">
            <motion.div
              :animate="{ rotateX, rotateY }"
              :transition="{ type: 'spring', stiffness: 130, damping: 15 }"
              style="transform-style: preserve-3d"
              class="mx-auto aspect-[3/4] max-w-[340px] rounded-xl border border-violet-400/35 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 p-5"
            >
              <div class="rounded-lg border border-slate-700/80 bg-slate-950/70 p-5 text-left">
                <p class="text-xs tracking-[0.2em] text-violet-300">DIGITAL FORTRESS</p>
                <p class="mt-3 text-3xl font-black text-white">PRIVACY IS POWER</p>
                <p class="mt-4 text-sm text-slate-300">By Gabriel Clemente (GABO)</p>
              </div>
            </motion.div>
          </CardContent>

          <div>
            <CardHeader>
              <CardTitle class="text-[clamp(1.4rem,3vw,2.2rem)]">{{ content.title }}</CardTitle>
              <CardDescription class="text-base">{{ content.description }}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul class="space-y-3">
                <li v-for="(point, idx) in props.content.points" :key="point" class="flex items-start gap-3 text-slate-200">
                  <component :is="icons[idx]" class="mt-0.5 size-5 shrink-0 text-cyan-300" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </CardContent>
          </div>
        </Card>
      </motion.div>
    </div>
  </section>
</template>
