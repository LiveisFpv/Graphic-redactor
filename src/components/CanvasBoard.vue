<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import {
  EllipseFigure,
  LineFigure,
  RectangleFigure,
  type Figure,
  type FigureStyle,
} from '@/models/figures'
import { useMementoStore } from '@/stores/Memento'
import { renderFigures } from '@/utils/canvasRenderer'

type Point = { x: number; y: number }

const store = useMementoStore()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const draftFigure = ref<Figure | null>(null)

let dragStart: Point | null = null
let draftId = ''
let resizeObserver: ResizeObserver | null = null

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `figure-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function getPointFromEvent(event: PointerEvent): Point | null {
  const canvas = canvasRef.value
  if (!canvas) {
    return null
  }

  const bounds = canvas.getBoundingClientRect()
  return {
    x: event.clientX - bounds.left,
    y: event.clientY - bounds.top,
  }
}

function createFigure(start: Point, end: Point, id: string): Figure {
  const style: FigureStyle = {
    strokeColor: store.strokeColor,
    fillColor: store.strokeColor,
    lineWidth: store.lineWidth,
  }

  if (store.selectedFigureType === 'line') {
    return new LineFigure(id, start.x, start.y, end.x, end.y, style)
  }

  if (store.selectedFigureType === 'ellipse') {
    const centerX = (start.x + end.x) / 2
    const centerY = (start.y + end.y) / 2
    const radiusX = Math.abs(end.x - start.x) / 2
    const radiusY = Math.abs(end.y - start.y) / 2
    return new EllipseFigure(id, centerX, centerY, radiusX, radiusY, style)
  }

  const x = Math.min(start.x, end.x)
  const y = Math.min(start.y, end.y)
  const width = Math.abs(end.x - start.x)
  const height = Math.abs(end.y - start.y)
  return new RectangleFigure(id, x, y, width, height, style)
}

function redraw() {
  const canvas = canvasRef.value
  if (!canvas) {
    return
  }

  const context = canvas.getContext('2d')
  if (!context) {
    return
  }

  const cssWidth = Math.max(1, Math.floor(canvas.clientWidth))
  const cssHeight = Math.max(1, Math.floor(canvas.clientHeight))
  const pixelRatio = window.devicePixelRatio || 1
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

  const toRender = draftFigure.value ? [...store.figures, draftFigure.value] : store.figures
  renderFigures(context, cssWidth, cssHeight, toRender)
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) {
    return
  }

  const cssWidth = Math.max(1, Math.floor(canvas.clientWidth))
  const cssHeight = Math.max(1, Math.floor(canvas.clientHeight))
  const pixelRatio = window.devicePixelRatio || 1
  const internalWidth = Math.floor(cssWidth * pixelRatio)
  const internalHeight = Math.floor(cssHeight * pixelRatio)

  if (canvas.width !== internalWidth || canvas.height !== internalHeight) {
    canvas.width = internalWidth
    canvas.height = internalHeight
  }

  redraw()
}

function startDraw(event: PointerEvent) {
  const canvas = canvasRef.value
  const point = getPointFromEvent(event)
  if (!canvas || !point) {
    return
  }

  dragStart = point
  draftId = createId()
  draftFigure.value = createFigure(point, point, draftId)
  canvas.setPointerCapture(event.pointerId)
  redraw()
}

function moveDraw(event: PointerEvent) {
  if (!dragStart) {
    return
  }

  const point = getPointFromEvent(event)
  if (!point) {
    return
  }

  draftFigure.value = createFigure(dragStart, point, draftId)
  redraw()
}

function finishDraw(event: PointerEvent) {
  const canvas = canvasRef.value
  if (!dragStart || !draftFigure.value || !canvas) {
    dragStart = null
    draftFigure.value = null
    return
  }

  if (canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId)
  }

  store.addFigure(draftFigure.value)
  dragStart = null
  draftFigure.value = null
  redraw()
}

function cancelDraw(event: PointerEvent) {
  const canvas = canvasRef.value
  if (canvas && canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId)
  }

  dragStart = null
  draftFigure.value = null
  redraw()
}

onMounted(() => {
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)

  if (canvasRef.value) {
    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(canvasRef.value)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCanvas)
  resizeObserver?.disconnect()
  resizeObserver = null
})

watch(
  [() => store.strokeColor, () => store.lineWidth, () => store.figures],
  () => {
    redraw()
  },
  { deep: false },
)
</script>

<template>
  <canvas
    id="canvas"
    ref="canvasRef"
    class="canvas"
    @pointerdown="startDraw"
    @pointermove="moveDraw"
    @pointerup="finishDraw"
    @pointercancel="cancelDraw"
  ></canvas>
</template>

<style scoped>
.canvas {
  display: block;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  min-height: 0;
  height: 100%;
  background: #ffffff;
  cursor: crosshair;
  touch-action: none;
}
</style>
