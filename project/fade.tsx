import { useClipRange } from "../src/lib/clip"
import { useCurrentFrame } from "../src/lib/frame"
import { FillFrame } from "../src/lib/layout/fill-frame"

type FadeInOutProps = {
  fadeIn?: number
  fadeOut?: number
  color?: string
  maxOpacity?: number
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export const FadeInOut = ({
  fadeIn = 0,
  fadeOut = 0,
  color = "#000000",
  maxOpacity = 1,
}: FadeInOutProps) => {
  const frame = useCurrentFrame()
  const clipRange = useClipRange()
  const totalFrames = clipRange ? Math.max(1, clipRange.end - clipRange.start + 1) : null

  const fadeInAlpha = fadeIn > 0 ? 1 - clamp01(frame / fadeIn) : 0
  const fadeOutAlpha =
    fadeOut > 0 && totalFrames != null
      ? clamp01((frame - (totalFrames - fadeOut)) / fadeOut)
      : 0
  const opacity = Math.max(fadeInAlpha, fadeOutAlpha) * maxOpacity

  return (
    <FillFrame
      style={{
        backgroundColor: color,
        opacity,
        pointerEvents: "none",
      }}
    />
  )
}
