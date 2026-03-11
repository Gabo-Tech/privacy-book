<script setup lang="ts">
import { AccordionContent } from 'radix-vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <AccordionContent
    :class="cn('overflow-hidden text-sm text-slate-300 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down', props.class)"
  >
    <div class="pb-4 pt-1">
      <slot />
    </div>
  </AccordionContent>
</template>
