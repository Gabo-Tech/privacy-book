<script setup lang="ts">
import { motion } from 'motion-v'
import Accordion from '@/components/ui/Accordion.vue'
import AccordionContent from '@/components/ui/AccordionContent.vue'
import AccordionItem from '@/components/ui/AccordionItem.vue'
import AccordionTrigger from '@/components/ui/AccordionTrigger.vue'

interface FaqItem {
  q: string
  a: string
}

interface Props {
  content: {
    title: string
    items: FaqItem[]
  }
}

defineProps<Props>()
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <motion.div
      :initial="{ opacity: 0, y: 20 }"
      :whileInView="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.25 }"
      class="mx-auto w-full max-w-[1600px]"
    >
      <h2 class="text-[clamp(1.4rem,3vw,2.2rem)] font-bold text-white">{{ content.title }}</h2>
      <div class="mt-6 rounded-xl border border-slate-800 bg-slate-900/65 px-4 sm:px-6">
        <Accordion type="single" collapsible class="w-full">
          <AccordionItem v-for="(faq, idx) in content.items" :key="faq.q" :value="`item-${idx}`">
            <AccordionTrigger>{{ faq.q }}</AccordionTrigger>
            <AccordionContent>{{ faq.a }}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </motion.div>
  </section>
</template>
