import { Clip, ClipSequence } from "../src/lib/clip";
import { seconds } from "../src/lib/frame";
import { OutlineText } from "../src/lib/misc/outline-text";
import { Sound } from "../src/lib/sound/sound";

export type ZundaProps = {
  before?: number,
  after?: number,
  text: string,
  voice: string,
  label?: string,
};

export const Zunda = ({ before, after, text, voice, label }: ZundaProps) => {
  const beforeNormalized = before ? before : seconds(0.3);
  const afterNormalized = after ? after : seconds(0.3);

  return (
    <Clip>
      <ClipSequence>
        <Clip duration={beforeNormalized} />
        <Clip label={label}>
          <Jimaku text={text} />
          <Sound sound={{ path: voice }} />
        </Clip>
        <Clip duration={afterNormalized} />
      </ClipSequence>
    </Clip>
  );
}

const Jimaku = ({ text }: { text: string }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 70,
        textAlign: "center",
      }}
    >
      <OutlineText
        text={text}
        color={"#ffffff"}
        outlineColor={"#15803d"}
        size={70}
        shadow={"0 0 16px rgba(21, 128, 61, 0.45)"}
      />
    </div>
  );
}
