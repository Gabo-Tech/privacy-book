<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <h3 :class="cn('text-xl font-bold leading-tight text-white', props.class)">
    <slot />
  </h3>
</template>
