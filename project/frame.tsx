import type { CSSProperties } from "react"
import type { Variable, Vec2 } from "../src/lib/animation"

type FrameValue<T> = T | Variable<T>

const resolveValue = <T,>(value: FrameValue<T> | undefined) => {
  if (value && typeof (value as Variable<T>).use === "function") {
    return (value as Variable<T>).use()
  }
  return value as T
}

const clampNumber = (value: number, fallback: number) =>
  Number.isFinite(value) ? value : fallback

export type FrameProps = {
  position?: FrameValue<Vec2>
  scale?: FrameValue<number>
  opacity?: FrameValue<number>
  origin?: CSSProperties["transformOrigin"]
  style?: CSSProperties
  className?: string
  absolute?: boolean
  children?: React.ReactNode
}

/**
 * Utility wrapper that applies translate/scale to any children.
 *
 * 任意の子要素に translate / scale を適用するユーティリティラッパー。
 *
 * @example
 * ```tsx
 * <Frame position={{ x: 100, y: 200 }} scale={1.0} opacity={0.8}>
 *   <Img src="assets/example.png" />
 * </Frame>
 * ```
 */
export const Frame = ({
  position,
  scale,
  opacity,
  origin = "top left",
  style,
  className,
  absolute = false,
  children,
}: FrameProps) => {
  const resolvedPosition = resolveValue(position) ?? { x: 0, y: 0 }
  const resolvedScale = resolveValue(scale) ?? 1
  const resolvedOpacity = resolveValue(opacity)
  const x = clampNumber(resolvedPosition.x, 0)
  const y = clampNumber(resolvedPosition.y, 0)
  const s = clampNumber(resolvedScale, 1)
  const o = resolvedOpacity == null ? null : clampNumber(resolvedOpacity, 1)

  const { transform, transformOrigin, ...restStyle } = style ?? {}
  const composedTransform = [
    `translate(${x}px, ${y}px)`,
    `scale(${s})`,
    transform,
  ]
    .filter(Boolean)
    .join(" ")

  const resolvedOrigin = transformOrigin ?? origin

  const baseStyle: CSSProperties = {
    position: absolute ? "absolute" : undefined,
    left: absolute ? 0 : undefined,
    top: absolute ? 0 : undefined,
    transform: composedTransform,
    transformOrigin: resolvedOrigin,
    opacity: o == null ? undefined : o,
    display: "inline-block",
  }

  return (
    <div
      className={className}
      style={{
        ...baseStyle,
        ...restStyle,
        transform: composedTransform,
        transformOrigin: resolvedOrigin,
      }}
    >
      {children}
    </div>
  )
}
