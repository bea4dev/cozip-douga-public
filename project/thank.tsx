import { useAnimation, useVariable } from "../src/lib/animation"
import { DrawText } from "../src/lib/animation/effect/draw-text"
import { BEZIER_SMOOTH } from "../src/lib/animation/functions"
import { Clip } from "../src/lib/clip"
import { seconds } from "../src/lib/frame"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { Sound } from "../src/lib/sound/sound"
import { Frame } from "./frame"

export const ThankYouForWatching = () => {
  const progress = useVariable(0)

  useAnimation(async (context) => {
    await context.move(progress).to(1, seconds(2.5), BEZIER_SMOOTH)
    await context.sleep(seconds(1.0))
    await context.move(progress).to(0, seconds(2.5), BEZIER_SMOOTH)
  }, [])

  return (
    <FillFrame>
      <Frame style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }} absolute>
        <DrawText text="Thank you for watching!" fontUrl="assets/NotoSerifCJKJP-Medium.ttf" progress={progress} />
      </Frame>
      <Clip>
        <Sound sound="assets/059_ずんだもん（ノーマル）_ご視聴ありがとうご….wav" />
      </Clip>
    </FillFrame>
  )
}
