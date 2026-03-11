<script setup lang="ts">
import { motion } from 'motion-v'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'

interface Quote {
  text: string
  author: string
}

interface Props {
  content: {
    title: string
    quotes: Quote[]
  }
}

defineProps<Props>()
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <div class="mx-auto w-full max-w-[1600px]">
      <h2 class="text-[clamp(1.4rem,3vw,2.2rem)] font-bold text-white">{{ content.title }}</h2>
      <div class="mt-6 grid gap-4 lg:grid-cols-3">
        <motion.div
          v-for="quote in content.quotes"
          :key="quote.text"
          :initial="{ opacity: 0, y: 18 }"
          :whileInView="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.3 }"
          :transition="{ duration: 0.45 }"
        >
          <Card class="h-full border-violet-400/30">
            <CardHeader>
              <CardTitle class="text-lg">"{{ quote.text }}"</CardTitle>
            </CardHeader>
            <CardContent class="text-sm text-violet-200">- {{ quote.author }}</CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  </section>
</template>
