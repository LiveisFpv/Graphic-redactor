<script setup lang="ts">
import type { FigureType } from '@/models/figures'
import { useMementoStore } from '@/stores/Memento'

const store = useMementoStore()

const tools: Array<{ type: FigureType; label: string }> = [
  { type: 'ellipse', label: 'Эллипс' },
  { type: 'rectangle', label: 'Прямоугольник' },
  { type: 'line', label: 'Линия' },
]
</script>

<template>
  <section class="section">
    <h3 class="title">Фигуры</h3>
    <div class="tools">
      <button
        v-for="tool in tools"
        :key="tool.type"
        type="button"
        class="tool-button"
        :class="{ active: store.selectedFigureType === tool.type }"
        @click="store.setFigureType(tool.type)"
      >
        <!-- <span class="icon">{{ tool.icon }}</span> -->
        <span class="label">{{ tool.label }}</span>
      </button>
    </div>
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

.tools {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tool-button {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background-soft);
  color: var(--color-text);
  cursor: pointer;
}

.tool-button:hover {
  border-color: var(--color-border-hover);
}

.tool-button.active {
  border-color: #2563eb;
  background: var(--color-background-selected);
}

.icon {
  min-width: 1.5rem;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;
  text-align: center;
}

.label {
  font-size: 0.95rem;
}
</style>
