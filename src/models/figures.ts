export type FigureType = 'ellipse' | 'rectangle' | 'line'

export interface FigureStyle {
  strokeColor: string
  fillColor?: string
  lineWidth: number
}

export interface Figure {
  id: string
  type: FigureType
  draw(ctx: CanvasRenderingContext2D): void
  clone(): Figure
}

abstract class BaseFigure implements Figure {
  constructor(
    public readonly id: string,
    public readonly type: FigureType,
    protected readonly style: FigureStyle,
  ) {}

  abstract draw(ctx: CanvasRenderingContext2D): void
  abstract clone(): Figure

  protected applyStyle(ctx: CanvasRenderingContext2D) {
    ctx.lineWidth = this.style.lineWidth
    ctx.strokeStyle = this.style.strokeColor

    if (this.style.fillColor) {
      ctx.fillStyle = this.style.fillColor
    }
  }

  protected cloneStyle(): FigureStyle {
    return { ...this.style }
  }
}

export class RectangleFigure extends BaseFigure {
  constructor(
    id: string,
    private readonly x: number,
    private readonly y: number,
    private readonly width: number,
    private readonly height: number,
    style: FigureStyle,
  ) {
    super(id, 'rectangle', style)
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save()
    this.applyStyle(ctx)
    ctx.beginPath()
    ctx.rect(this.x, this.y, this.width, this.height)

    if (this.style.fillColor) {
      ctx.fill()
    }

    ctx.stroke()
    ctx.restore()
  }

  clone(): Figure {
    return new RectangleFigure(this.id, this.x, this.y, this.width, this.height, this.cloneStyle())
  }
}

export class EllipseFigure extends BaseFigure {
  constructor(
    id: string,
    private readonly centerX: number,
    private readonly centerY: number,
    private readonly radiusX: number,
    private readonly radiusY: number,
    style: FigureStyle,
  ) {
    super(id, 'ellipse', style)
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save()
    this.applyStyle(ctx)
    ctx.beginPath()
    ctx.ellipse(this.centerX, this.centerY, this.radiusX, this.radiusY, 0, 0, Math.PI * 2)

    if (this.style.fillColor) {
      ctx.fill()
    }

    ctx.stroke()
    ctx.restore()
  }

  clone(): Figure {
    return new EllipseFigure(
      this.id,
      this.centerX,
      this.centerY,
      this.radiusX,
      this.radiusY,
      this.cloneStyle(),
    )
  }
}

export class LineFigure extends BaseFigure {
  constructor(
    id: string,
    private readonly x1: number,
    private readonly y1: number,
    private readonly x2: number,
    private readonly y2: number,
    style: FigureStyle,
  ) {
    super(id, 'line', style)
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save()
    this.applyStyle(ctx)
    ctx.beginPath()
    ctx.moveTo(this.x1, this.y1)
    ctx.lineTo(this.x2, this.y2)
    ctx.stroke()
    ctx.restore()
  }

  clone(): Figure {
    return new LineFigure(this.id, this.x1, this.y1, this.x2, this.y2, this.cloneStyle())
  }
}
