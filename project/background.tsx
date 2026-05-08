import type { CSSProperties } from "react"
import { FillFrame } from "../src/lib/layout/fill-frame"

type BackgroundProps = {
  style?: CSSProperties
}

export const Background = ({ style }: BackgroundProps) => {
  return (
    <FillFrame
      style={{
        backgroundColor: "#07090d",
        backgroundImage: [
          "radial-gradient(circle, rgba(210, 220, 232, 0.18) 1px, transparent 1.4px)",
          "radial-gradient(circle, rgba(210, 220, 232, 0.06) 1px, transparent 1.4px)",
          "linear-gradient(135deg, rgba(20, 28, 40, 0.72), rgba(8, 10, 15, 0.96) 58%, rgba(16, 18, 24, 1))",
        ].join(", "),
        backgroundSize: "76px 76px, 22px 22px, 100% 100%",
        backgroundPosition: "0 0, 0 0, center",
        ...style,
      }}
    />
  )
}
