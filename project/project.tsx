import { Clip, ClipSequence } from "../src/lib/clip"
import { seconds } from "../src/lib/frame"
import { Project, type ProjectSettings } from "../src/lib/project"
import { Sound } from "../src/lib/sound/sound"
import { TimeLine } from "../src/lib/timeline"
import { Intro } from "./intro"
import { Part1 } from "./part1"
import { Part2, Part2Intro } from "./part2"
import { Part3, Part3Intro } from "./part3"
import { Part4, Part4Intro } from "./part4"
import { ThankYouForWatching } from "./thank"
import { Thumbnail } from "./thumbnail"

export const PROJECT_SETTINGS: ProjectSettings = {
  name: "framescript-template",
  width: 1920,
  height: 1080,
  fps: 60,
}

export const PROJECT = () => {
  return (
    <Project>
      <TimeLine>
        <ClipSequence>
          <Clip label="Hello">
            <Intro />
          </Clip>
          <Clip label="thumbnail" duration={seconds(3)}>
            <Thumbnail />
          </Clip>
          <Clip label="Part1">
            <Part1 />
          </Clip>
          <Clip label="Part2Intro">
            <Part2Intro />
          </Clip>
          <Clip label="Part2">
            <Part2 />
          </Clip>
          <Clip label="Part3Intro">
            <Part3Intro />
          </Clip>
          <Clip label="Part3">
            <Part3 />
          </Clip>
          <Clip label="Part4Intro">
            <Part4Intro />
          </Clip>
          <Clip label="Part4">
            <Part4 />
          </Clip>
          <Clip label="ThankYouForWatching">
            <ThankYouForWatching />
          </Clip>
        </ClipSequence>
        <ClipSequence>
          <Clip duration={seconds(19.5)} />
          <Clip label="BGM">
            <Sound sound={{ path: "assets/BGM.mp3" }} fadeOutFrames={seconds(1)} volume={0.025} />
          </Clip>
          <Clip label="BGM">
            <Sound sound={{ path: "assets/BGM.mp3" }} trim={{ from: 0, duration: seconds(76) }} fadeOutFrames={seconds(1)} volume={0.025} />
          </Clip>
        </ClipSequence>
      </TimeLine>
    </Project>
  )
}
