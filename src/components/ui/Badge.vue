<script setup lang="ts">
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-cyan-400/50 bg-cyan-500/10 text-cyan-200',
        matrix: 'border-lime-400/50 bg-lime-500/10 text-lime-200',
        warning: 'border-red-400/50 bg-red-500/10 text-red-200',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

type BadgeVariant = VariantProps<typeof badgeVariants>

interface Props {
  variant?: BadgeVariant['variant']
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  class: undefined,
})

const classes = computed(() => cn(badgeVariants({ variant: props.variant }), props.class))
</script>

<template>
  <span :class="classes"><slot /></span>
</template>
