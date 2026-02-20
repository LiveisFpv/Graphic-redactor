<script setup lang="ts">
import { computed } from 'vue'

import { useMementoStore } from '@/stores/Memento'

const store = useMementoStore()

const red = computed({
  get: () => store.red,
  set: (value: number) => store.setRed(Number(value)),
})

const green = computed({
  get: () => store.green,
  set: (value: number) => store.setGreen(Number(value)),
})

const blue = computed({
  get: () => store.blue,
  set: (value: number) => store.setBlue(Number(value)),
})

const lineWidth = computed({
  get: () => store.lineWidth,
  set: (value: number) => store.setLineWidth(Number(value)),
})
</script>

<template>
  <section class="section">
    <h3 class="title">Палитра RGB</h3>

    <div class="swatch" :style="{ backgroundColor: store.strokeColor }"></div>

    <label class="row">
      <span class="channel">R</span>
      <input v-model.number="red" type="range" min="0" max="255" />
      <input v-model.number="red" type="number" min="0" max="255" class="number" />
    </label>

    <label class="row">
      <span class="channel">G</span>
      <input v-model.number="green" type="range" min="0" max="255" />
      <input v-model.number="green" type="number" min="0" max="255" class="number" />
    </label>

    <label class="row">
      <span class="channel">B</span>
      <input v-model.number="blue" type="range" min="0" max="255" />
      <input v-model.number="blue" type="number" min="0" max="255" class="number" />
    </label>

    <label class="row">
      <span class="channel">Wid</span>
      <input v-model.number="lineWidth" type="range" min="1" max="50" />
      <input v-model.number="lineWidth" type="number" min="1" max="50" class="number" />
    </label>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.title {
  font-weight: 600;
}

.swatch {
  width: 100%;
  height: 2.5rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.row {
  display: grid;
  grid-template-columns: 1.25rem 1fr 3.5rem;
  gap: 0.5rem;
  align-items: center;
}

.channel {
  text-align: center;
  font-weight: 600;
}

.number {
  width: 100%;
}
</style>
