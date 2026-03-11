<script setup lang="ts">
import { AccordionHeader, AccordionTrigger } from 'radix-vue'
import { ChevronDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      :class="cn('group flex min-h-11 flex-1 items-center justify-between py-4 text-left font-medium text-cyan-100 transition hover:text-cyan-300', props.class)"
    >
      <slot />
      <ChevronDown
        class="size-4 shrink-0 text-cyan-300 transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </AccordionTrigger>
  </AccordionHeader>
</template>
