<script setup lang="ts">
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import { motion } from 'motion-v'
import type { Language } from '@/composables/useLanguage'

interface Props {
  language: Language
  nav: {
    brand: string
    subtitle: string
    switchTo: string
    langEn: string
    langEs: string
  }
}

defineProps<Props>()

const emit = defineEmits<{
  'update:language': [language: Language]
}>()
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
    <div class="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
      <motion.div
        :initial="{ opacity: 0, y: -18 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.45 }"
        class="flex min-w-0 items-center gap-3"
      >
        <div class="size-10 rounded-md bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_25px_rgba(56,189,248,0.35)]" />
        <div class="min-w-0">
          <p class="truncate text-base font-semibold tracking-wide text-white sm:text-lg">{{ nav.brand }}</p>
          <p class="truncate text-xs text-cyan-200/80">{{ nav.subtitle }}</p>
        </div>
      </motion.div>

      <div class="flex items-center gap-2">
        <Badge variant="matrix" class="hidden sm:inline-flex">{{ nav.switchTo }}</Badge>
        <Button
          variant="ghost"
          size="sm"
          :class="language === 'en' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300'"
          @click="emit('update:language', 'en')"
          :aria-label="nav.langEn"
        >
          {{ nav.langEn }}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          :class="language === 'es' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-300'"
          @click="emit('update:language', 'es')"
          :aria-label="nav.langEs"
        >
          {{ nav.langEs }}
        </Button>
      </div>
    </div>
  </header>
</template>
