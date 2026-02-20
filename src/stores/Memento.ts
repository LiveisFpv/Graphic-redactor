import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import type { Figure, FigureType } from '@/models/figures'

function clampChannel(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)))
}

function clampLineWidth(value: number): number {
  return Math.max(1, Math.min(50, Math.round(value)))
}

function cloneFigures(source: Figure[]): Figure[] {
  return source.map((figure) => figure.clone())
}

export const useMementoStore = defineStore('memento', () => {
  const figures = ref<Figure[]>([])
  const undoStack = ref<Figure[][]>([[]])
  const redoStack = ref<Figure[][]>([])
  const selectedFigureType = ref<FigureType>('rectangle')
  const red = ref(34)
  const green = ref(115)
  const blue = ref(202)
  const lineWidth = ref(2)

  const strokeColor = computed(() => `rgb(${red.value}, ${green.value}, ${blue.value})`)
  const canUndo = computed(() => undoStack.value.length > 1)
  const canRedo = computed(() => redoStack.value.length > 0)

  function setFigureType(type: FigureType) {
    selectedFigureType.value = type
  }

  function setRed(value: number) {
    red.value = clampChannel(value)
  }

  function setGreen(value: number) {
    green.value = clampChannel(value)
  }

  function setBlue(value: number) {
    blue.value = clampChannel(value)
  }

  function setLineWidth(value: number) {
    lineWidth.value = clampLineWidth(value)
  }

  function commitFigures(nextFigures: Figure[]) {
    const snapshot = cloneFigures(nextFigures)
    figures.value = snapshot
    undoStack.value = [...undoStack.value, cloneFigures(snapshot)]
    redoStack.value = []
  }

  function addFigure(figure: Figure) {
    commitFigures([...figures.value, figure])
  }

  function setFigures(nextFigures: Figure[]) {
    commitFigures(nextFigures)
  }

  function clearFigures() {
    commitFigures([])
  }

  function undo() {
    if (!canUndo.value) {
      return
    }

    const currentSnapshot = undoStack.value[undoStack.value.length - 1]
    const previousSnapshot = undoStack.value[undoStack.value.length - 2]
    if (!currentSnapshot || !previousSnapshot) {
      return
    }

    undoStack.value = undoStack.value.slice(0, -1)
    redoStack.value = [...redoStack.value, cloneFigures(currentSnapshot)]
    figures.value = cloneFigures(previousSnapshot)
  }

  function redo() {
    if (!canRedo.value) {
      return
    }

    const restoredSnapshot = redoStack.value[redoStack.value.length - 1]
    if (!restoredSnapshot) {
      return
    }

    redoStack.value = redoStack.value.slice(0, -1)
    undoStack.value = [...undoStack.value, cloneFigures(restoredSnapshot)]
    figures.value = cloneFigures(restoredSnapshot)
  }

  return {
    figures,
    canUndo,
    canRedo,
    selectedFigureType,
    red,
    green,
    blue,
    lineWidth,
    strokeColor,
    setFigureType,
    setRed,
    setGreen,
    setBlue,
    setLineWidth,
    addFigure,
    setFigures,
    clearFigures,
    undo,
    redo,
  }
})
