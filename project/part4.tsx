import { useAnimation, useVariable } from "../src/lib/animation"
import { DrawText } from "../src/lib/animation/effect/draw-text"
import { BEZIER_SMOOTH } from "../src/lib/animation/functions"
import { Clip, ClipSequence } from "../src/lib/clip"
import { seconds } from "../src/lib/frame"
import { Img } from "../src/lib/image"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { Background } from "./background"
import { FadeInOut } from "./fade"
import { Frame } from "./frame"
import { Zunda } from "./zunda"

export const Part4Intro = () => {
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
        text="まとめ"
        fontUrl="assets/NotoSerifCJKJP-Medium.ttf"
        progress={progress}
      />
    </Frame>
  )
}

const GithubImage = () => {
  const opacity = useVariable(0)
  const y = useVariable(24)

  useAnimation(async (context) => {
    await context.waitUntilClip("GithubImageStart")
    await context.parallel([
      context.move(opacity).to(1, seconds(0.45), BEZIER_SMOOTH),
      context.move(y).to(0, seconds(0.45), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("GithubImageEnd")
    await context.parallel([
      context.move(opacity).to(0, seconds(0.4), BEZIER_SMOOTH),
      context.move(y).to(-18, seconds(0.4), BEZIER_SMOOTH),
    ])
  }, [])

  return (
    <FillFrame style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          opacity: opacity.use(),
          transform: `translateY(${y.use()}px)`,
        }}
      >
        <div
          style={{
            filter: "drop-shadow(0 18px 34px rgba(0, 0, 0, 0.38))",
          }}
        >
          <Img
            src="assets/github.png"
            style={{
              width: 885,
              height: 369,
              objectFit: "contain",
              display: "block",
              borderRadius: 10,
            }}
          />
        </div>
      </div>
    </FillFrame>
  )
}

export const Part4 = () => {
  return (
    <FillFrame>
      <Background />
      <GithubImage />
      <ClipSequence>
        <Clip duration={seconds(0.5)} />
        <Zunda
          text="以上の要領でCoZipを組みました"
          voice="assets/052_ずんだもん（ノーマル）_以上の要領でコジッ….wav"
        />
        <Zunda
          text="ありがたいことにこのソフトは一部メディアでも"
          voice="assets/053_ずんだもん（ノーマル）_ありがたいことにこ….wav"
        />
        <Zunda
          text="取り上げてもらえました"
          voice="assets/054_ずんだもん（ノーマル）_取り上げてもらえま….wav"
        />
        <Clip duration={1} label="GithubImageStart" />
        <Zunda
          text="ただ、実は現時点で二か月近く放置してしまっているのだ"
          voice="assets/055_ずんだもん（ノーマル）_ただ、実は現時点で….wav"
        />
        <Clip duration={1} label="GithubImageEnd" />
        <Zunda
          text="少し不安定な部分があるのでそのあたりも追々改良したい"
          voice="assets/056_ずんだもん（ノーマル）_少し不安定な部分が….wav"
        />
        <Zunda
          text="他にも色々やっていることがあるので"
          voice="assets/057_ずんだもん（ノーマル）_他にも色々やってい….wav"
        />
        <Zunda
          text="それも今後紹介したいです"
          voice="assets/058_ずんだもん（ノーマル）_それも今後紹介した….wav"
          after={seconds(1)}
        />
      </ClipSequence>
      <FadeInOut fadeIn={seconds(0.5)} fadeOut={seconds(1)} />
    </FillFrame>
  )
}
