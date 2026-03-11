<script setup lang="ts">
import { ref } from 'vue'
import { motion } from 'motion-v'
import { Coins, Shield } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardFooter from '@/components/ui/CardFooter.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import HoverCard from '@/components/ui/HoverCard.vue'
import HoverCardContent from '@/components/ui/HoverCardContent.vue'
import HoverCardTrigger from '@/components/ui/HoverCardTrigger.vue'

const OFFICIAL_URL = 'https://digital-fortress.gabo.rocks/l/digital-fortress'
const ANON_URL = 'https://xmrbazaar.com/listing/UMqr'

interface Props {
  content: {
    title: string
    subtitle: string
    official: {
      title: string
      description: string
      cta: string
    }
    anonymous: {
      title: string
      description: string
      cta: string
      copy: string
      copied: string
    }
  }
}

defineProps<Props>()

const copied = ref(false)

async function copyAnonLink() {
  await navigator.clipboard.writeText(ANON_URL)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <section class="px-4 py-16 sm:px-6 lg:px-10">
    <div class="mx-auto w-full max-w-[1600px]">
      <motion.div
        :initial="{ opacity: 0, y: 18 }"
        :whileInView="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.2 }"
        class="mb-8"
      >
        <h2 class="text-[clamp(1.4rem,3vw,2.3rem)] font-bold text-white">{{ content.title }}</h2>
        <p class="mt-2 text-slate-300">{{ content.subtitle }}</p>
      </motion.div>

      <div class="grid gap-6 lg:grid-cols-2">
        <motion.div
          :initial="{ opacity: 0, x: -24 }"
          :whileInView="{ opacity: 1, x: 0 }"
          :viewport="{ once: true }"
        >
          <Card class="h-full border-cyan-400/35">
            <CardHeader>
              <CardTitle class="flex items-center gap-2"><Shield class="size-5 text-cyan-300" />{{ content.official.title }}</CardTitle>
              <CardDescription>{{ content.official.description }}</CardDescription>
            </CardHeader>
            <CardContent class="text-sm text-slate-300">
              Instant access, cleaner checkout flow, and seamless updates from the official channel.
            </CardContent>
            <CardFooter>
              <motion.div :whileHover="{ scale: 1.03 }" :whileTap="{ scale: 0.97 }">
                <Button as="a" :href="OFFICIAL_URL" target="_blank" rel="noopener noreferrer" size="lg">
                  {{ content.official.cta }}
                </Button>
              </motion.div>
            </CardFooter>
          </Card>
        </motion.div>

        <motion.div
          :initial="{ opacity: 0, x: 24 }"
          :whileInView="{ opacity: 1, x: 0 }"
          :viewport="{ once: true }"
        >
          <Card class="h-full border-lime-400/40 bg-gradient-to-br from-slate-900/90 to-emerald-900/10">
            <CardHeader>
              <CardTitle class="flex items-center gap-2"><Coins class="size-5 text-lime-300" />{{ content.anonymous.title }}</CardTitle>
              <CardDescription>{{ content.anonymous.description }}</CardDescription>
            </CardHeader>
            <CardContent class="text-sm text-slate-300">
              Optimized for readers who prioritize anonymous payments and stronger metadata minimization.
            </CardContent>
            <CardFooter class="flex-wrap">
              <motion.div :whileHover="{ scale: 1.03 }" :whileTap="{ scale: 0.97 }">
                <Button as="a" variant="matrix" :href="ANON_URL" target="_blank" rel="noopener noreferrer" size="lg">
                  {{ content.anonymous.cta }}
                </Button>
              </motion.div>

              <HoverCard>
                <HoverCardTrigger as-child>
                  <Button variant="outline" @click="copyAnonLink">{{ copied ? content.anonymous.copied : content.anonymous.copy }}</Button>
                </HoverCardTrigger>
                <HoverCardContent>
                  Share this listing safely or move it to your private notes before checkout.
                </HoverCardContent>
              </HoverCard>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </div>
  </section>
</template>
