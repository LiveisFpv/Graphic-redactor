<script setup lang="ts">
import CanvasBoard from '@/components/CanvasBoard.vue'
import FigurePanel from '@/components/FigurePanel.vue'
</script>

<template>
  <main id="main">
    <CanvasBoard />
    <FigurePanel></FigurePanel>
  </main>
</template>

<style scoped>
main {
  display: flex;
  align-items: stretch;
  width: 100%;
  height: 100vh;
  box-sizing: border-box;
  overflow: hidden;
  border-left: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  border-top: 1px solid var(--color-border);
}
</style>
