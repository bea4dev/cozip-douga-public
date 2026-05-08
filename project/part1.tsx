import { useAnimation, useVariable } from "../src/lib/animation"
import { BEZIER_SMOOTH } from "../src/lib/animation/functions"
import {
  createSimpleLipSync,
  Motion,
  PsdCharacter,
} from "../src/lib/character/character-unit"
import { Clip, ClipSequence } from "../src/lib/clip"
import { seconds } from "../src/lib/frame"
import { Img } from "../src/lib/image"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { Background } from "./background"
import { FadeInOut } from "./fade"
import { Frame } from "./frame"
import { Zunda } from "./zunda"

const CoZipLogoCatch = () => {
  const logoOpacity = useVariable(0)
  const logoScale = useVariable(0.92)
  const logoPosition = useVariable({ x: 620, y: 430 })

  useAnimation(async (context) => {
    await context.waitUntilClip("CoZipLogoStart")
    await context.parallel([
      context.move(logoOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
      context.move(logoScale).to(1, seconds(0.5), BEZIER_SMOOTH),
      context
        .move(logoPosition)
        .to({ x: 620, y: 400 }, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("CoZipLogoEnd")
    await context.parallel([
      context.move(logoOpacity).to(0, seconds(0.4), BEZIER_SMOOTH),
      context.move(logoScale).to(0.96, seconds(0.4), BEZIER_SMOOTH),
      context
        .move(logoPosition)
        .to({ x: 620, y: 380 }, seconds(0.4), BEZIER_SMOOTH),
    ])
  }, [])

  const logoOpacityValue = logoOpacity.use()

  return (
    <FillFrame style={{ pointerEvents: "none" }}>
      <Frame
        absolute
        position={logoPosition}
        scale={logoScale}
        opacity={logoOpacityValue}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 52,
          filter:
            "drop-shadow(0 18px 30px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 18px rgba(79, 185, 255, 0.28))",
        }}
      >
        <Img
          src="assets/cozip.png"
          style={{
            width: 190,
            height: 190,
            objectFit: "contain",
            display: "block",
          }}
        />
        <div
          style={{
            color: "#eef7ff",
            fontFamily:
              '"Inter", "Segoe UI", "Noto Sans JP", system-ui, sans-serif',
            fontSize: 128,
            fontWeight: 800,
            lineHeight: 1,
            textShadow: "0 0 16px rgba(101, 205, 255, 0.32)",
            whiteSpace: "nowrap",
          }}
        >
          CoZip
        </div>
      </Frame>
    </FillFrame>
  )
}

export const Part1 = () => {
  const zundaPosition = useVariable(500)
  const zundaOpacity = useVariable(0)
  const cpuIconOpacity = useVariable(0)
  const plusOpacity = useVariable(0)
  const gpuIconOpacity = useVariable(0)
  const cpuIconY = useVariable(22)
  const plusY = useVariable(22)
  const gpuIconY = useVariable(22)
  const webGpuLogoOpacity = useVariable(0)
  const webGpuLogoY = useVariable(-22)
  const windowsLogoOpacity = useVariable(0)
  const platformPlus1Opacity = useVariable(0)
  const linuxLogoOpacity = useVariable(0)
  const platformPlus2Opacity = useVariable(0)
  const appleLogoOpacity = useVariable(0)
  const windowsLogoY = useVariable(22)
  const platformPlus1Y = useVariable(22)
  const linuxLogoY = useVariable(22)
  const platformPlus2Y = useVariable(22)
  const appleLogoY = useVariable(22)

  useAnimation(async (context) => {
    await context.waitUntilClip("HelloStart")
    await context.parallel([
      context.move(zundaPosition).to(400, seconds(0.5), BEZIER_SMOOTH),
      context.move(zundaOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("HelloEnd")
    await context.parallel([
      context.move(zundaPosition).to(500, seconds(0.5), BEZIER_SMOOTH),
      context.move(zundaOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("CPU&GPU")
    await context.parallel([
      context.move(cpuIconOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
      context.move(cpuIconY).to(0, seconds(0.5), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.2))
    await context.parallel([
      context.move(plusOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
      context.move(plusY).to(0, seconds(0.5), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.2))
    await context.parallel([
      context.move(gpuIconOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
      context.move(gpuIconY).to(0, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("CPU&GPU End")
    await context.parallel([
      context.move(cpuIconOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(cpuIconY).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(plusOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(plusY).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(gpuIconOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(gpuIconY).to(22, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("WebGPU")
    await context.parallel([
      context.move(webGpuLogoOpacity).to(1, seconds(0.5), BEZIER_SMOOTH),
      context.move(webGpuLogoY).to(-44, seconds(0.5), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("PlatformLogos")
    await context.parallel([
      context.move(windowsLogoOpacity).to(1, seconds(0.4), BEZIER_SMOOTH),
      context.move(windowsLogoY).to(0, seconds(0.4), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.15))
    await context.parallel([
      context.move(platformPlus1Opacity).to(1, seconds(0.4), BEZIER_SMOOTH),
      context.move(platformPlus1Y).to(0, seconds(0.4), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.15))
    await context.parallel([
      context.move(linuxLogoOpacity).to(1, seconds(0.4), BEZIER_SMOOTH),
      context.move(linuxLogoY).to(0, seconds(0.4), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.15))
    await context.parallel([
      context.move(platformPlus2Opacity).to(1, seconds(0.4), BEZIER_SMOOTH),
      context.move(platformPlus2Y).to(0, seconds(0.4), BEZIER_SMOOTH),
    ])
    await context.sleep(seconds(0.15))
    await context.parallel([
      context.move(appleLogoOpacity).to(1, seconds(0.4), BEZIER_SMOOTH),
      context.move(appleLogoY).to(0, seconds(0.4), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("WebGPU End")
    await context.parallel([
      context.move(webGpuLogoOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(webGpuLogoY).to(-22, seconds(0.5), BEZIER_SMOOTH),
      context.move(windowsLogoOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(windowsLogoY).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(platformPlus1Opacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(platformPlus1Y).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(linuxLogoOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(linuxLogoY).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(platformPlus2Opacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(platformPlus2Y).to(22, seconds(0.5), BEZIER_SMOOTH),
      context.move(appleLogoOpacity).to(0, seconds(0.5), BEZIER_SMOOTH),
      context.move(appleLogoY).to(22, seconds(0.5), BEZIER_SMOOTH),
    ])
  }, [])

  const SimpleLipSync = createSimpleLipSync({
    kind: "bool",
    options: {
      Default: "表情/口/1",
      Open: "表情/口/1",
      Closed: "表情/口/5",
    },
  })

  return (
    <FillFrame>
      <Background />
      <CoZipLogoCatch />
      <Frame
        absolute
        position={{ x: 1300, y: zundaPosition.use() }}
        opacity={zundaOpacity.use()}
        scale={0.25}
      >
        <PsdCharacter psd="assets/zundamonA.psd">
          <Motion
            motion={() => ({
              "表情/目/5": true,
              "表情/目/9": false,
            })}
          />
          <SimpleLipSync voiceLabel={["zunda0", "zunda1"]} threshold={0.05} />
        </PsdCharacter>
      </Frame>
      <FillFrame
        style={{
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 100,
            transform: "translateY(-40px)",
          }}
        >
          <Img
            src="assets/cpu.svg"
            style={{
              width: 170,
              height: 170,
              opacity: cpuIconOpacity.use(),
              transform: `translateY(${cpuIconY.use()}px)`,
              filter: "drop-shadow(0 14px 22px rgba(0, 0, 0, 0.35))",
            }}
          />
          <div
            style={{
              color: "#eef7ff",
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1,
              opacity: plusOpacity.use(),
              transform: `translateY(${plusY.use()}px)`,
              textShadow: "0 8px 18px rgba(0, 0, 0, 0.35)",
            }}
          >
            +
          </div>
          <Img
            src="assets/gpu.svg"
            style={{
              width: 170,
              height: 170,
              opacity: gpuIconOpacity.use(),
              transform: `translateY(${gpuIconY.use()}px)`,
              filter: "drop-shadow(0 14px 22px rgba(0, 0, 0, 0.35))",
            }}
          />
        </div>
      </FillFrame>
      <FillFrame
        style={{
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <Img
          src="assets/webgpu-responsive.svg"
          style={{
            width: 520,
            height: 520,
            opacity: webGpuLogoOpacity.use(),
            transform: `translateY(${webGpuLogoY.use()}px)`,
            filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.38))",
          }}
        />
      </FillFrame>
      <FillFrame
        style={{
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 48,
            transform: "translateY(250px)",
          }}
        >
          <Img
            src="assets/windows.svg"
            style={{
              width: 92,
              height: 92,
              opacity: windowsLogoOpacity.use(),
              transform: `translateY(${windowsLogoY.use()}px)`,
              filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.35))",
            }}
          />
          <div
            style={{
              color: "#eef7ff",
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1,
              opacity: platformPlus1Opacity.use(),
              transform: `translateY(${platformPlus1Y.use()}px)`,
              textShadow: "0 8px 18px rgba(0, 0, 0, 0.35)",
            }}
          >
            +
          </div>
          <Img
            src="assets/linux.svg"
            style={{
              width: 92,
              height: 92,
              opacity: linuxLogoOpacity.use(),
              transform: `translateY(${linuxLogoY.use()}px)`,
              filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.35))",
            }}
          />
          <div
            style={{
              color: "#eef7ff",
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1,
              opacity: platformPlus2Opacity.use(),
              transform: `translateY(${platformPlus2Y.use()}px)`,
              textShadow: "0 8px 18px rgba(0, 0, 0, 0.35)",
            }}
          >
            +
          </div>
          <Img
            src="assets/apple.svg"
            style={{
              width: 92,
              height: 92,
              opacity: appleLogoOpacity.use(),
              transform: `translateY(${appleLogoY.use()}px)`,
              filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.35))",
            }}
          />
        </div>
      </FillFrame>
      <ClipSequence>
        <Clip duration={seconds(0.3)} />
        <Clip duration={1} label="HelloStart" />
        <Zunda
          after={seconds(0.1)}
          text="こんにちは"
          voice="assets/001_ずんだもん（ノーマル）_こんにちは.wav"
          label="zunda0"
        />
        <Zunda
          text="投稿者代理のずんだもんなのだ"
          voice="assets/002_ずんだもん（ノーマル）_投稿者代理のずんだ….wav"
          label="zunda1"
          after={1}
        />
        <Clip duration={seconds(0.3)} label="HelloEnd" />
        <Zunda
          text="今回はGPUを使ってZip圧縮を行うソフトを"
          voice="assets/003_ずんだもん（ノーマル）_今回はGPUを使っ….wav"
          after={seconds(0.1)}
        />
        <Zunda
          text="開発してみたのでその紹介です"
          voice="assets/004_ずんだもん（ノーマル）_開発してみたのでそ….wav"
        />
        <Clip label="CoZipLogoStart" duration={1} />
        <Zunda
          text='このソフト"CoZip"は実験的なプロジェクトですが'
          voice="assets/005_ずんだもん（ノーマル）_このソフト、コジッ….wav"
          after={seconds(0.1)}
        />
        <Zunda
          text="既に大抵の圧縮解凍ソフトよりも数倍速いです"
          voice="assets/006_ずんだもん（ノーマル）_既に大抵の圧縮解凍….wav"
        />
        <Clip label="CoZipLogoEnd" duration={1} />
        <Zunda
          text="現在はWindowsのみをサポートしていますが"
          voice="assets/007_ずんだもん（ノーマル）_現在はWindow….wav"
        />
        <Zunda
          text="将来的には他プラットフォームもサポート予定です"
          voice="assets/008_ずんだもん（ノーマル）_将来的には他プラッ….wav"
          after={seconds(0.5)}
        />
        <Zunda
          text="さて、コンセプトについてですが非常に単純で"
          voice="assets/009_ずんだもん（ノーマル）_さて、コンセプトに….wav"
        />
        <Clip duration={1} label="CPU&GPU" />
        <Zunda
          text="「CPUとGPUの両方を使用することで最速を目指そう」"
          voice="assets/010_ずんだもん（ノーマル）_CPUとGPUの両….wav"
          after={seconds(0.1)}
        />
        <Zunda text="です" voice="assets/011_ずんだもん（ノーマル）_です.wav" />
        <Clip duration={1} label="CPU&GPU End" />
        <Clip duration={1} label="WebGPU" />
        <Zunda
          text="GPUのAPIはDirectXではなくWebGPUを採用しました"
          voice="assets/012_ずんだもん（ノーマル）_GPUのAPIはD….wav"
        />
        <Zunda
          text="WebGPUとはGPUを使用するための"
          voice="assets/013_ずんだもん（ノーマル）_WebGPUとはG….wav"
          after={1}
        />
        <Zunda
          text="クロスプラットフォームAPIです"
          voice="assets/014_ずんだもん（ノーマル）_クロスプラットフォ….wav"
        />
        <Clip duration={1} label="PlatformLogos" />
        <Zunda
          text="つまり様々な環境上で同じコードを動かすことができます"
          voice="assets/015_ずんだもん（ノーマル）_つまり、様々な環境….wav"
        />
        <Clip duration={seconds(0.5)} label="WebGPU End" />
      </ClipSequence>
      <FadeInOut fadeIn={seconds(0.3)} fadeOut={seconds(0.3)} />
    </FillFrame>
  )
}
