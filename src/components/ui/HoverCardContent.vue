<script setup lang="ts">
import { HoverCardContent } from 'radix-vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: string
  sideOffset?: number
}

const props = withDefaults(defineProps<Props>(), {
  class: undefined,
  sideOffset: 8,
})
</script>

<template>
  <HoverCardContent
    :side-offset="sideOffset"
    :class="cn('z-50 max-w-xs rounded-lg border border-cyan-400/40 bg-slate-900/95 p-3 text-xs text-cyan-100 shadow-2xl shadow-cyan-950/70', props.class)"
  >
    <slot />
  </HoverCardContent>
</template>
