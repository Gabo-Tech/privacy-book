<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <div :class="cn('flex items-center gap-3 px-6 pb-6', props.class)">
    <slot />
  </div>
</template>
