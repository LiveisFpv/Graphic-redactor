<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

import Figure from '@/components/Figure.vue'
import Pallete from '@/components/Pallete.vue'
import { useMementoStore } from '@/stores/Memento'

const store = useMementoStore()

function isTextInputTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  const tagName = target.tagName
  return (
    target.isContentEditable || tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT'
  )
}

function handleKeyDown(event: KeyboardEvent) {
  if (!(event.ctrlKey || event.metaKey) || isTextInputTarget(event.target)) {
    return
  }

  const key = event.key.toLowerCase()

  if (key === 'z' && !event.shiftKey) {
    event.preventDefault()
    store.undo()
    return
  }

  if (key === 'y' || (key === 'z' && event.shiftKey)) {
    event.preventDefault()
    store.redo()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<template>
  <aside class="panel">
    <Figure />
    <section class="history">
      <h3 class="title">История</h3>
      <div class="history-buttons">
        <button type="button" class="history-button" :disabled="!store.canUndo" @click="store.undo">
          Undo (Ctrl+Z)
        </button>
        <button type="button" class="history-button" :disabled="!store.canRedo" @click="store.redo">
          Redo (Ctrl+Y)
        </button>
      </div>
    </section>
    <Pallete class="end" />
  </aside>
</template>

<style scoped>
.panel {
  flex: 0 0 250px;
  box-sizing: border-box;
  padding: 1.5rem;
  height: 100vh;
  border-left: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 2rem;
  overflow-y: auto;
}

.history {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.title {
  font-weight: 600;
}

.history-buttons {
  display: grid;
  gap: 0.5rem;
}

.history-button {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: #ffffff;
  color: #1f2937;
  cursor: pointer;
}

.history-button:hover:enabled {
  border-color: #9ca3af;
}

.history-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.end {
  margin-top: auto;
}
</style>
