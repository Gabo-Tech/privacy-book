<script setup lang="ts">
import { computed } from 'vue'
import { type ButtonVariants, buttonVariants } from './button'
import { cn } from '@/lib/utils'

interface Props {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  class?: string
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  as: 'button',
  type: 'button',
  href: undefined,
  target: undefined,
  rel: undefined,
  class: undefined,
})

const classes = computed(() =>
  cn(buttonVariants({ variant: props.variant, size: props.size }), props.class),
)
</script>

<template>
  <a
    v-if="as === 'a'"
    :href="href"
    :target="target"
    :rel="rel"
    :class="classes"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>
