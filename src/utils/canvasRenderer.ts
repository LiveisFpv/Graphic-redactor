import type { Figure } from '@/models/figures'

export function renderFigures(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  figures: Figure[],
) {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight)

  for (const figure of figures) {
    figure.draw(ctx)
  }
}
