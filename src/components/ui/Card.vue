<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <div
    :class="cn('rounded-xl border border-slate-800/80 bg-slate-900/70 backdrop-blur-xl text-slate-100 shadow-[0_8px_45px_rgba(2,6,23,0.75)]', props.class)"
  >
    <slot />
  </div>
</template>
