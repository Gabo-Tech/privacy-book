<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)

let raf = 0
let resizeListener: (() => void) | null = null

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  const context = canvas.getContext('2d')
  if (!context) return

  const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@'
  let columns = 0
  let drops: number[] = []

  const setup = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    columns = Math.floor(canvas.width / 16)
    drops = Array.from({ length: columns }, () => Math.random() * canvas.height)
  }

  setup()

  const draw = () => {
    context.fillStyle = 'rgba(2, 6, 23, 0.09)'
    context.fillRect(0, 0, canvas.width, canvas.height)

    context.fillStyle = 'rgba(74, 222, 128, 0.26)'
    context.font = '12px monospace'

    for (let i = 0; i < drops.length; i += 1) {
      const char = chars[Math.floor(Math.random() * chars.length)] ?? '0'
      const dropY = drops[i] ?? 0
      context.fillText(char, i * 16, dropY)

      if (dropY > canvas.height && Math.random() > 0.975) {
        drops[i] = 0
      }

      drops[i] = dropY + 11
    }

    raf = requestAnimationFrame(draw)
  }

  draw()

  resizeListener = () => setup()
  window.addEventListener('resize', resizeListener)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  if (resizeListener) {
    window.removeEventListener('resize', resizeListener)
  }
})
</script>

<template>
  <canvas ref="canvasRef" class="pointer-events-none fixed inset-0 -z-10 opacity-30" aria-hidden="true" />
</template>
