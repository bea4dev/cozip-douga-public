import { useAnimation, useVariable } from "../src/lib/animation"
import { DrawText } from "../src/lib/animation/effect/draw-text"
import { BEZIER_SMOOTH } from "../src/lib/animation/functions"
import { Clip, ClipForkSequence, ClipSequence } from "../src/lib/clip"
import { seconds, useCurrentFrame } from "../src/lib/frame"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { Background } from "./background"
import { FadeInOut } from "./fade"
import { Frame } from "./frame"
import { Zunda } from "./zunda"

export const Part2Intro = () => {
  const progress = useVariable(0)

  useAnimation(async (context) => {
    await context.move(progress).to(1, seconds(2.5), BEZIER_SMOOTH)
    await context.sleep(seconds(0.5))
    await context.move(progress).to(0, seconds(2.5), BEZIER_SMOOTH)
  }, [])

  return (
    <Frame
      style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
      absolute
    >
      <DrawText
        text="CoZipの仕組み"
        fontUrl="assets/NotoSerifCJKJP-Medium.ttf"
        progress={progress}
      />
    </Frame>
  )
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}
const mix = (from: number, to: number, t: number) => from + (to - from) * t

const WorkDistributionAnimation = () => {
  const frame = useCurrentFrame()
  const cycleFrames = seconds(5)
  const totalFrames = cycleFrames * 3
  const localFrame = Math.min(frame, totalFrames - 1)
  const t = (localFrame % cycleFrames) / cycleFrames
  const fadeFrames = seconds(0.5)
  const containerOpacity = Math.min(
    1,
    localFrame / fadeFrames,
    (totalFrames - 1 - localFrame) / fadeFrames,
  )

  const taskStyle = {
    position: "absolute" as const,
    width: 28,
    height: 28,
    borderRadius: 5,
    background: "#eef7ff",
    boxShadow: "0 8px 18px rgba(0, 0, 0, 0.3)",
  }

  const movingTask = ({
    id,
    from,
    to,
    start,
    duration,
    size = 28,
    color = "#eef7ff",
    hideAfter = 0.98,
  }: {
    id: string
    from: { x: number; y: number }
    to: { x: number; y: number }
    start: number
    duration: number
    size?: number
    color?: string
    hideAfter?: number
  }) => {
    const p = smooth((t - start) / duration)
    const x = mix(from.x, to.x, p)
    const y = mix(from.y, to.y, p)
    const opacity = t < start - 0.08 || t > hideAfter ? 0 : 1

    return (
      <div
        key={id}
        style={{
          ...taskStyle,
          left: x,
          top: y,
          width: size,
          height: size,
          background: color,
          opacity,
        }}
      />
    )
  }

  const cpuCoreCenters = [
    { x: 1176, y: 271 },
    { x: 1272, y: 271 },
    { x: 1176, y: 367 },
    { x: 1272, y: 367 },
  ]
  const cpuTargets = cpuCoreCenters.map((pos) => ({
    x: pos.x - 10,
    y: pos.y - 10,
  }))
  const queueTaskPositions = Array.from({ length: 10 }, (_, index) => ({
    x: 270 + 34 + (index % 5) * 42,
    y: 252 + 98 + Math.floor(index / 5) * 44,
  }))
  const gpuCorePositions = Array.from({ length: 32 }, (_, index) => ({
    x: 1078 + (index % 8) * 32,
    y: 622 + Math.floor(index / 8) * 32,
  }))
  const gpuTargets = gpuCorePositions.map((pos) => ({
    x: pos.x + 6,
    y: pos.y + 6,
  }))
  const splitBox = { x: 732, y: 620, width: 115, height: 68 }
  const splitCenter = {
    x: splitBox.x + splitBox.width / 2,
    y: splitBox.y + splitBox.height / 2,
  }

  return (
    <FillFrame style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          fontFamily: '"Inter", "Segoe UI", "Noto Sans JP", sans-serif',
          color: "#eef7ff",
          opacity: clamp01(containerOpacity),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 270,
            top: 252,
            width: 270,
            height: 318,
            border: "2px solid rgba(238, 247, 255, 0.35)",
            borderRadius: 18,
            background: "rgba(8, 12, 18, 0.38)",
          }}
        >
          <div style={{ padding: "18px 20px", fontSize: 30, fontWeight: 700 }}>
            Global Queue
          </div>
          {queueTaskPositions.map((pos, index) => (
            <div
              key={index}
              style={{
                ...taskStyle,
                left: pos.x - 270,
                top: pos.y - 252,
                opacity: 0.35,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: 32,
              right: 32,
              bottom: 36,
              height: 16,
              borderRadius: 999,
              background: "rgba(238, 247, 255, 0.18)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.min(100, t * 160)}%`,
                height: "100%",
                background: "#38bdf8",
              }}
            />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 1040,
            top: 208,
            width: 320,
            height: 255,
            border: "2px solid rgba(238, 247, 255, 0.35)",
            borderRadius: 18,
            background: "rgba(8, 12, 18, 0.35)",
          }}
        >
          <div style={{ padding: "18px 22px", fontSize: 32, fontWeight: 800 }}>
            CPU
          </div>
          {cpuCoreCenters.map((pos, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                left: pos.x - 1040 - 32,
                top: pos.y - 208 - 32,
                width: 64,
                height: 64,
                borderRadius: 12,
                border: "2px solid rgba(238, 247, 255, 0.35)",
                background: "rgba(238, 247, 255, 0.08)",
                display: "grid",
                placeItems: "center",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            left: 1020,
            top: 548,
            width: 380,
            height: 245,
            border: "2px solid rgba(238, 247, 255, 0.35)",
            borderRadius: 18,
            background: "rgba(8, 12, 18, 0.35)",
          }}
        >
          <div style={{ padding: "18px 22px", fontSize: 32, fontWeight: 800 }}>
            GPU
          </div>
          {gpuCorePositions.map((pos, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                left: pos.x - 1020,
                top: pos.y - 548,
                width: 20,
                height: 20,
                borderRadius: 5,
                background:
                  t > 0.58 + index * 0.006 + 0.22
                    ? "rgba(56, 189, 248, 0.9)"
                    : "rgba(238, 247, 255, 0.16)",
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            left: splitBox.x,
            top: splitBox.y,
            width: splitBox.width,
            height: splitBox.height,
            borderRadius: 14,
            border: "2px solid rgba(56, 189, 248, 0.5)",
            background: "rgba(56, 189, 248, 0.1)",
            display: "grid",
            placeItems: "center",
            fontSize: 18,
            fontWeight: 700,
            opacity: t > 0.42 ? 1 : 0.45,
          }}
        >
          split
        </div>

        {cpuTargets.map((to, index) =>
          movingTask({
            id: `cpu-${index}`,
            from: queueTaskPositions[index],
            to,
            start: 0.12 + index * 0.08,
            duration: 0.24,
          }),
        )}

        {movingTask({
          id: "gpu-block",
          from: queueTaskPositions[5],
          to: { x: splitCenter.x - 14, y: splitCenter.y - 14 },
          start: 0.34,
          duration: 0.2,
          size: 28,
          color: "#38bdf8",
          hideAfter: 0.54,
        })}
        <div
          style={{
            ...taskStyle,
            left: splitCenter.x - 14,
            top: splitCenter.y - 14,
            opacity: t < 0.54 || t > 0.88 ? 0 : clamp01((0.88 - t) / 0.34),
            background: "#38bdf8",
          }}
        />

        {gpuTargets.map((to, index) =>
          movingTask({
            id: `gpu-${index}`,
            from: { x: splitCenter.x - 6, y: splitCenter.y - 6 },
            to,
            start: 0.58 + index * 0.006,
            duration: 0.22,
            size: 12,
            color: "#38bdf8",
          }),
        )}
      </div>
    </FillFrame>
  )
}

export const Part2 = () => {
  return (
    <FillFrame>
      <Background />
      <ClipSequence>
        <Clip duration={seconds(0.5)} />
        <Zunda
          text="次は具体的な仕組みについて解説してみます"
          voice="assets/016_ずんだもん（ノーマル）_次は具体的な仕組み….wav"
        />
        <ClipForkSequence>
          <Clip duration={seconds(3.5)} />
          <Clip label="WorkDistribution" duration={seconds(15)}>
            <WorkDistributionAnimation />
          </Clip>
        </ClipForkSequence>
        <Zunda
          text="Zip圧縮では、実はデータを細切れにして"
          voice="assets/017_ずんだもん（ノーマル）_Zip圧縮では、実….wav"
          after={1}
        />
        <Zunda
          text="個別に圧縮することが許可されています"
          voice="assets/018_ずんだもん（ノーマル）_個別に圧縮すること….wav"
        />
        <Zunda
          text="つまり、事前に細切れにしてCPUとGPU"
          voice="assets/019_ずんだもん（ノーマル）_つまり、事前に細切….wav"
          after={seconds(0.2)}
        />
        <Zunda
          text="それぞれに仕事を振るだけです"
          voice="assets/020_ずんだもん（ノーマル）_それぞれに仕事を振….wav"
        />
        <Zunda
          text="特にGPUでは更に細かく分割することで"
          voice="assets/021_ずんだもん（ノーマル）_特にGPUでは更に….wav"
          after={1}
        />
        <Zunda
          text="高速化しています"
          voice="assets/022_ずんだもん（ノーマル）_高速化しています.wav"
        />
        <Zunda
          text="個別に圧縮することで僅かに圧縮率が低下する"
          voice="assets/023_ずんだもん（ノーマル）_個別に圧縮すること….wav"
          after={1}
        />
        <Zunda
          text="デメリットがありますが、ほぼ無視できるレベルです"
          voice="assets/024_ずんだもん（ノーマル）_デメリットがありま….wav"
          before={seconds(0.1)}
        />
      </ClipSequence>
      <FadeInOut fadeIn={seconds(0.5)} fadeOut={seconds(0.5)} />
    </FillFrame>
  )
}
