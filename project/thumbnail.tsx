import { SpeedLines } from "../src/lib/animation/effect/speed-lines";
import { Motion, PsdCharacter } from "../src/lib/character/character-unit";
import { Clip, ClipSequence } from "../src/lib/clip";
import { seconds } from "../src/lib/frame";
import { Img } from "../src/lib/image";
import { FillFrame } from "../src/lib/layout/fill-frame"
import { OutlineText } from "../src/lib/misc/outline-text";
import { Sound } from "../src/lib/sound/sound";
import { FadeInOut } from "./fade";
import { Frame } from "./frame";

export const Thumbnail = () => {
  return (
    <FillFrame>
      <Frame absolute position={{ x: -300, y: -100 }} scale={1.5}>
        <Img src="assets/cozip0.png" />
      </Frame>
      <Frame absolute position={{ x: 1300, y: 400 }} opacity={1} scale={0.25}>
        <PsdCharacter psd="assets/zundamonA.psd">
          <Motion motion={() => ({
            "表情/目/20": true,
            "表情/目/9": false,
          })} />
        </PsdCharacter>
      </Frame>
      <SpeedLines />
      <Frame absolute position={{ x: 600, y: 100 }} scale={4.0}>
        <OutlineText text="GPU" outlineWidth={15}  />
      </Frame>
      <Frame absolute position={{ x: 1300, y: 250 }} scale={2.0}>
        <OutlineText text="で" outlineWidth={15}  />
      </Frame>
      <Frame absolute position={{ x: 635, y: 670 }} scale={4.0}>
        <OutlineText text="圧縮" outlineWidth={15} color="#ead247" />
      </Frame> 
      <ClipSequence>
        <Clip duration={seconds(0.3)} />
        <Clip>
          <Sound sound={{ path: "assets/dodon.mp3" }} />
        </Clip>
      </ClipSequence>
      <FadeInOut fadeIn={seconds(0.5)} fadeOut={seconds(0.5)} />
    </FillFrame>
  );
}
