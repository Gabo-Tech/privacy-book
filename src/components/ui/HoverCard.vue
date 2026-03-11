<script setup lang="ts">
import { HoverCardRoot, type HoverCardRootProps } from 'radix-vue'

defineProps<HoverCardRootProps>()
</script>

<template>
  <HoverCardRoot v-bind="$props">
    <slot />
  </HoverCardRoot>
</template>
