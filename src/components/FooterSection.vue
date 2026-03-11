<script setup lang="ts">
import type { Language } from '@/composables/useLanguage'
import Button from '@/components/ui/Button.vue'

interface Props {
  language: Language
  content: {
    privacyNote: string
    madeBy: string
    follow: string
    copyright: string
  }
  nav: {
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
  <footer class="border-t border-slate-800 bg-slate-950/90 px-4 py-10 sm:px-6 lg:px-10">
    <div class="mx-auto flex w-full max-w-[1600px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm text-cyan-200">{{ content.privacyNote }}</p>
        <div class="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <a href="https://solutions.gabo.rocks/" target="_blank" rel="noopener noreferrer" class="hover:text-cyan-300">
            {{ content.madeBy }}
          </a>
          <a href="https://x.com/GABRIELxCxR" target="_blank" rel="noopener noreferrer" class="hover:text-cyan-300">
            {{ content.follow }}
          </a>
        </div>
        <p class="mt-3 text-xs text-slate-500">© {{ new Date().getFullYear() }} Digital Fortress. {{ content.copyright }}</p>
      </div>

      <div class="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          :class="language === 'en' ? 'bg-cyan-500/20 text-cyan-100' : 'text-slate-300'"
          @click="emit('update:language', 'en')"
        >
          {{ nav.langEn }}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          :class="language === 'es' ? 'bg-cyan-500/20 text-cyan-100' : 'text-slate-300'"
          @click="emit('update:language', 'es')"
        >
          {{ nav.langEs }}
        </Button>
      </div>
    </div>
  </footer>
</template>
