import { useAnimation, useVariable } from "../src/lib/animation";
import { BEZIER_SMOOTH } from "../src/lib/animation/functions";
import { seconds } from "../src/lib/frame"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { OutlineText } from "../src/lib/misc/outline-text";
import { Sound } from "../src/lib/sound/sound";
import { Video, video_length } from "../src/lib/video/video"
import { FadeInOut } from "./fade";
import { Frame } from "./frame";

const VIDEO = { path: "assets/intro.mp4" };

export const Intro = () => {
  const GiBOpacity = useVariable(0);
  const CompressOpacity = useVariable(0);

  useAnimation(async (context) => {
    await context.waitUntil(180);

    await context.move(GiBOpacity).to(1, seconds(0.5), BEZIER_SMOOTH);

    await context.waitUntil(280);

    await context.move(GiBOpacity).to(0, seconds(0.5), BEZIER_SMOOTH);

    await context.waitUntil(390);

    await context.move(CompressOpacity).to(1, seconds(0.5), BEZIER_SMOOTH);

    await context.waitUntil(450);

    await context.move(CompressOpacity).to(0, seconds(0.5), BEZIER_SMOOTH);
  }, [])

  return (
    <FillFrame style={{ alignItems: "center", justifyContent: "center" }}>
      <Video
        video={VIDEO}
        trim={{ from: seconds(6.5), duration: video_length(VIDEO) - seconds(6.5) - seconds(4) }}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          transform: `scale(2.0)`,
          transformOrigin: "center center",
        }}
      />
      <Sound
        sound={"assets/bgm0.mp3"}
        trim={{ from: seconds(7), duration: seconds(15.8) }}
        fadeInFrames={seconds(0.5)}
        fadeOutFrames={seconds(0.5)}
        volume={0.25}
      />
      <Frame position={{ x: 200, y: -100 }} opacity={GiBOpacity.use()}>
        <OutlineText text="10GB" />
      </Frame>
      <Frame position={{ x: 200, y: -300 }} opacity={CompressOpacity.use()}>
        <OutlineText text="圧縮！！" />
      </Frame>
      <FadeInOut fadeOut={seconds(1)} />
    </FillFrame>
  )
}
