import { useAnimation, useVariable } from "../src/lib/animation"
import { DrawText } from "../src/lib/animation/effect/draw-text"
import { BEZIER_SMOOTH } from "../src/lib/animation/functions"
import { Clip, ClipSequence } from "../src/lib/clip"
import { seconds } from "../src/lib/frame"
import { FillFrame } from "../src/lib/layout/fill-frame"
import { Background } from "./background"
import { FadeInOut } from "./fade"
import { Frame } from "./frame"
import { Zunda } from "./zunda"

export const Part3Intro = () => {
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
        text="Zip圧縮の仕組み"
        fontUrl="assets/NotoSerifCJKJP-Medium.ttf"
        progress={progress}
      />
    </Frame>
  )
}

const LZ77ReferenceAnimation = () => {
  const containerOpacity = useVariable(0)
  const inputOpacity = useVariable(0)
  const cursorOpacity = useVariable(0)
  const cursorIndex = useVariable(0)
  const sourceGuideOpacity = useVariable(0)
  const sourceGuideLength = useVariable(0)
  const repeatGuideOpacity = useVariable(0)
  const repeatGuideLength = useVariable(0)
  const compressedOpacity = useVariable(0)
  const compareOpacity = useVariable(0)
  const compareLength = useVariable(0)
  const tokenRaise = useVariable(0)

  useAnimation(async (context) => {
    await context.waitUntilClip("LZ77")
    await context.move(containerOpacity).to(1, seconds(0.5), BEZIER_SMOOTH)

    await context.waitUntilClip("LZ77DataExample")
    await context.parallel([
      context.move(inputOpacity).to(1, seconds(0.6), BEZIER_SMOOTH),
      context.move(cursorOpacity).to(1, seconds(0.4), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("LZ77ScanStart")
    await context.parallel([
      context.move(cursorIndex).to(7, seconds(1.2), BEZIER_SMOOTH),
      context.move(sourceGuideOpacity).to(1, seconds(0.8), BEZIER_SMOOTH),
      context.move(sourceGuideLength).to(1, seconds(0.8), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("LZ77MatchFound")
    await context.parallel([
      context.move(cursorIndex).to(20, seconds(0.9), BEZIER_SMOOTH),
      context.move(repeatGuideOpacity).to(1, seconds(0.55), BEZIER_SMOOTH),
      context.move(repeatGuideLength).to(1, seconds(0.55), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("LZ77Replace")
    await context.parallel([
      context.move(compressedOpacity).to(1, seconds(0.65), BEZIER_SMOOTH),
      context.move(tokenRaise).to(1, seconds(0.65), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("LZ77Compressed")
    await context.parallel([
      context.move(compareOpacity).to(1, seconds(0.7), BEZIER_SMOOTH),
      context.move(compareLength).to(1, seconds(0.7), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("LZ77DiagramFadeOut")
    await context.move(containerOpacity).to(0, seconds(0.3), BEZIER_SMOOTH)
  }, [])

  const letters = "ABCDEFXABCDEFYABCDEF".split("")
  const panelLeft = 260
  const panelTop = 205
  const inputX = 130
  const inputY = 155
  const compressedX = 130
  const compressedY = 365
  const charWidth = 52
  const groupWidth = charWidth * 6
  const cursorX = inputX + cursorIndex.use() * charWidth
  const sourceLeft = inputX
  const firstRepeatLeft = inputX + charWidth * 7
  const secondRepeatLeft = inputX + charWidth * 14
  const commonText = {
    fontFamily: '"Inter", "Segoe UI", "Noto Sans JP", sans-serif',
    color: "#eef7ff",
  }

  const Guide = ({
    left,
    top,
    color,
    opacity,
    progress,
    label,
  }: {
    left: number
    top: number
    color: string
    opacity: number
    progress: number
    label: string
  }) => (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: groupWidth * progress,
        height: 58,
        borderBottom: `5px solid ${color}`,
        opacity,
        overflow: "visible",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 64,
          textAlign: "center",
          fontSize: 22,
          fontWeight: 750,
          opacity: progress,
          ...commonText,
          color,
        }}
      >
        {label}
      </div>
    </div>
  )

  const Token = ({ children }: { children: string }) => (
    <span
      style={{
        display: "inline-grid",
        placeItems: "center",
        width: 104,
        height: 54,
        margin: "0 14px",
        borderRadius: 8,
        border: "2px solid rgba(252, 211, 77, 0.82)",
        color: "#fde68a",
        fontSize: 34,
        fontWeight: 850,
        transform: `translateY(${2 * tokenRaise.use()}px)`,
      }}
    >
      {children}
    </span>
  )

  const OutputChar = ({ children }: { children: string }) => (
    <span
      style={{
        display: "inline-grid",
        placeItems: "center",
        width: charWidth,
        height: 62,
      }}
    >
      {children}
    </span>
  )

  return (
    <FillFrame style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: containerOpacity.use(),
          ...commonText,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: panelLeft,
            top: panelTop,
            width: 1400,
            height: 610,
            border: "2px solid rgba(238, 247, 255, 0.22)",
            borderRadius: 12,
            background: "rgba(8, 12, 18, 0.24)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 44,
              top: 34,
              fontSize: 32,
              fontWeight: 850,
              letterSpacing: 0,
            }}
          >
            LZ77: 繰り返しを参照に置き換える
          </div>

          <div
            style={{
              position: "absolute",
              left: 44,
              top: 118,
              fontSize: 24,
              color: "#cbd5e1",
              opacity: inputOpacity.use(),
            }}
          >
            元のデータ
          </div>

          <Guide
            left={sourceLeft}
            top={inputY - 8}
            color="#67e8f9"
            opacity={sourceGuideOpacity.use()}
            progress={sourceGuideLength.use()}
            label="最初に出た 6文字"
          />
          <Guide
            left={firstRepeatLeft}
            top={inputY - 8}
            color="#fcd34d"
            opacity={repeatGuideOpacity.use()}
            progress={repeatGuideLength.use()}
            label="同じ 6文字"
          />
          <Guide
            left={secondRepeatLeft}
            top={inputY - 8}
            color="#fcd34d"
            opacity={repeatGuideOpacity.use()}
            progress={repeatGuideLength.use()}
            label="同じ 6文字"
          />

          <div style={{ opacity: inputOpacity.use() }}>
            {letters.map((letter, index) => {
              return (
                <div
                  key={`${letter}-${index}`}
                  style={{
                    position: "absolute",
                    left: inputX + index * charWidth,
                    top: inputY,
                    width: charWidth,
                    height: 62,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: '"JetBrains Mono", "Consolas", monospace',
                    fontSize: 46,
                    fontWeight: 900,
                  }}
                >
                  {letter}
                </div>
              )
            })}
          </div>

          <div
            style={{
              position: "absolute",
              left: cursorX,
              top: inputY - 16,
              width: 3,
              height: 96,
              opacity: cursorOpacity.use(),
              background: "#eef7ff",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: cursorX - 50,
              top: inputY + 88,
              width: 104,
              textAlign: "center",
              fontSize: 20,
              fontWeight: 750,
              opacity: cursorOpacity.use(),
            }}
          >
            読む位置
          </div>

          <div
            style={{
              position: "absolute",
              left: 44,
              top: 328,
              fontSize: 24,
              color: "#cbd5e1",
              opacity: compressedOpacity.use(),
            }}
          >
            参照に置き換えた後
          </div>

          <div
            style={{
              position: "absolute",
              left: compressedX,
              top: compressedY,
              height: 70,
              display: "flex",
              alignItems: "center",
              fontFamily: '"JetBrains Mono", "Consolas", monospace',
              fontSize: 46,
              fontWeight: 900,
              opacity: compressedOpacity.use(),
            }}
          >
            {"ABCDEFX".split("").map((letter, index) => (
              <OutputChar key={`${letter}-${index}`}>{letter}</OutputChar>
            ))}
            <Token>7,6</Token>
            <OutputChar>Y</OutputChar>
            <Token>7,6</Token>
          </div>

          <div
            style={{
              position: "absolute",
              left: compressedX + 378,
              top: compressedY + 82,
              fontSize: 21,
              fontWeight: 750,
              color: "#fde68a",
              opacity: compressedOpacity.use(),
            }}
          >
            7文字戻って、6文字コピー
          </div>

          <div
            style={{
              position: "absolute",
              left: inputX,
              right: 120,
              top: 520,
              opacity: compareOpacity.use(),
            }}
          >
            <div
              style={{
                height: 5,
                width: charWidth * letters.length * compareLength.use(),
                background: "rgba(238, 247, 255, 0.38)",
              }}
            />
            <div
              style={{
                marginTop: 12,
                height: 5,
                width: 675 * compareLength.use(),
                background: "#86efac",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: charWidth * letters.length + 22,
                top: -13,
                fontSize: 22,
                fontWeight: 750,
                color: "#cbd5e1",
              }}
            >
              21文字
            </div>
            <div
              style={{
                position: "absolute",
                left: 697,
                top: 4,
                fontSize: 22,
                fontWeight: 750,
                color: "#bbf7d0",
              }}
            >
              短くなる
            </div>
          </div>
        </div>
      </div>
    </FillFrame>
  )
}

const HuffmanCodingAnimation = () => {
  const containerOpacity = useVariable(0)
  const inputOpacity = useVariable(0)
  const simpleOpacity = useVariable(0)
  const simpleLength = useVariable(0)
  const freqOpacity = useVariable(0)
  const mergeOne = useVariable(0)
  const mergeTwo = useVariable(0)
  const mergeThree = useVariable(0)
  const codeOpacity = useVariable(0)
  const huffmanOpacity = useVariable(0)
  const huffmanLength = useVariable(0)
  const compareOpacity = useVariable(0)

  useAnimation(async (context) => {
    await context.waitUntilClip("Huffman")
    await context.move(containerOpacity).to(1, seconds(0.5), BEZIER_SMOOTH)

    await context.waitUntilClip("HuffmanInput")
    await context.move(inputOpacity).to(1, seconds(0.55), BEZIER_SMOOTH)

    await context.waitUntilClip("HuffmanSimple")
    await context.parallel([
      context.move(simpleOpacity).to(1, seconds(0.6), BEZIER_SMOOTH),
      context.move(simpleLength).to(1, seconds(0.8), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("HuffmanTree")
    await context.parallel([
      context.move(freqOpacity).to(1, seconds(0.45), BEZIER_SMOOTH),
      context.move(mergeOne).to(1, seconds(0.75), BEZIER_SMOOTH),
    ])
    await context.move(mergeTwo).to(1, seconds(0.75), BEZIER_SMOOTH)
    await context.move(mergeThree).to(1, seconds(0.75), BEZIER_SMOOTH)

    await context.waitUntilClip("HuffmanCodes")
    await context.parallel([
      context.move(codeOpacity).to(1, seconds(0.6), BEZIER_SMOOTH),
      context.move(huffmanOpacity).to(1, seconds(0.55), BEZIER_SMOOTH),
      context.move(huffmanLength).to(1, seconds(0.8), BEZIER_SMOOTH),
    ])

    await context.waitUntilClip("HuffmanCompare")
    await context.move(compareOpacity).to(1, seconds(0.65), BEZIER_SMOOTH)

    await context.waitUntilClip("HuffmanDiagramFadeOut")
    await context.move(containerOpacity).to(0, seconds(0.5), BEZIER_SMOOTH)
  }, [])

  const input = "AAAAABBCD".split("") as Array<"A" | "B" | "C" | "D">
  const symbolColors = {
    A: "#67e8f9",
    B: "#fde68a",
    C: "#c4b5fd",
    D: "#86efac",
  }
  const simpleCode = {
    A: "00",
    B: "01",
    C: "10",
    D: "11",
  }
  const huffmanCode = {
    A: "0",
    B: "10",
    C: "110",
    D: "111",
  }
  const simpleSegments = input.map((letter) => ({
    letter,
    bits: simpleCode[letter].split(""),
    color: symbolColors[letter],
  }))
  const huffmanSegments = input.map((letter) => ({
    letter,
    bits: huffmanCode[letter].split(""),
    color: symbolColors[letter],
  }))
  const segmentGap = 9
  const segmentPadding = 8
  const segmentBitGap = 2
  const bitRowWidth = (segments: typeof simpleSegments) =>
    segments.reduce(
      (sum, segment) =>
        sum +
        segment.bits.length * 24 +
        (segment.bits.length - 1) * segmentBitGap +
        segmentPadding,
      0,
    ) +
    (segments.length - 1) * segmentGap
  const simpleBarWidth = bitRowWidth(simpleSegments)
  const huffmanBarWidth = bitRowWidth(huffmanSegments)
  const commonText = {
    fontFamily: '"Inter", "Segoe UI", "Noto Sans JP", sans-serif',
    color: "#eef7ff",
  }

  const BitRow = ({
    segments,
    opacity,
    progress,
  }: {
    segments: Array<{ letter: string; bits: string[]; color: string }>
    opacity: number
    progress: number
  }) => (
    <div
      style={{
        display: "flex",
        gap: segmentGap,
        opacity,
        clipPath: `inset(0 ${100 - progress * 100}% 0 0)`,
      }}
    >
      {segments.map((segment, segmentIndex) => (
        <div
          key={`${segment.letter}-${segmentIndex}`}
          style={{
            display: "flex",
            gap: segmentBitGap,
            padding: "0 4px 5px",
            borderBottom: `4px solid ${segment.color}`,
            background: `${segment.color}18`,
            borderRadius: 6,
          }}
        >
          {segment.bits.map((bit, bitIndex) => (
            <div
              key={`${bit}-${bitIndex}`}
              style={{
                width: 24,
                height: 34,
                display: "grid",
                placeItems: "center",
                fontFamily: '"JetBrains Mono", "Consolas", monospace',
                fontSize: 24,
                fontWeight: 850,
                color: segment.color,
              }}
            >
              {bit}
            </div>
          ))}
        </div>
      ))}
    </div>
  )

  const TreeNode = ({
    x,
    y,
    label,
    opacity,
    color = "#eef7ff",
    code,
  }: {
    x: number
    y: number
    label: string
    opacity: number
    color?: string
    code?: string
  }) => (
    <>
      <div
        style={{
          position: "absolute",
          left: x - 42,
          top: y - 34,
          width: 84,
          height: 68,
          borderRadius: 999,
          border: `2px solid ${color}`,
          display: "grid",
          placeItems: "center",
          fontSize: 20,
          fontWeight: 850,
          opacity,
          color,
          background: "rgba(8, 12, 18, 0.42)",
        }}
      >
        {label}
      </div>
      {code && (
        <div
          style={{
            position: "absolute",
            left: x - 44,
            top: y + 42,
            width: 88,
            textAlign: "center",
            fontFamily: '"JetBrains Mono", "Consolas", monospace',
            fontSize: 20,
            fontWeight: 850,
            color,
            opacity: opacity * codeOpacity.use(),
          }}
        >
          {code}
        </div>
      )}
    </>
  )

  const TreeLine = ({
    x1,
    y1,
    x2,
    y2,
    progress,
  }: {
    x1: number
    y1: number
    x2: number
    y2: number
    progress: number
  }) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const length = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx)

    return (
      <div
        style={{
          position: "absolute",
          left: x1,
          top: y1,
          width: length,
          height: 3,
          background: "rgba(238, 247, 255, 0.55)",
          opacity: progress,
          transform: `rotate(${angle}rad) scaleX(${progress})`,
          transformOrigin: "left center",
        }}
      />
    )
  }

  const EdgeLabel = ({
    x,
    y,
    label,
    opacity,
  }: {
    x: number
    y: number
    label: string
    opacity: number
  }) => (
    <div
      style={{
        position: "absolute",
        left: x - 12,
        top: y - 14,
        width: 24,
        height: 24,
        display: "grid",
        placeItems: "center",
        borderRadius: 999,
        background: "rgba(8, 12, 18, 0.7)",
        color: "#cbd5e1",
        fontFamily: '"JetBrains Mono", "Consolas", monospace',
        fontSize: 18,
        fontWeight: 900,
        opacity,
      }}
    >
      {label}
    </div>
  )

  const CodeTable = ({
    opacity,
    title,
    rows,
    top,
  }: {
    opacity: number
    title: string
    rows: string[]
    top: number
  }) => (
    <div
      style={{
        position: "absolute",
        left: 44,
        top,
        display: "flex",
        gap: 18,
        alignItems: "center",
        opacity,
        fontSize: 23,
        fontWeight: 800,
      }}
    >
      <span style={{ color: "#cbd5e1", width: 112 }}>{title}</span>
      {rows.map((row) => (
        <span
          key={row}
          style={{
            fontFamily: '"JetBrains Mono", "Consolas", monospace',
            color: "#eef7ff",
          }}
        >
          {row}
        </span>
      ))}
    </div>
  )

  return (
    <FillFrame style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: containerOpacity.use(),
          ...commonText,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 260,
            top: 205,
            width: 1400,
            height: 610,
            border: "2px solid rgba(238, 247, 255, 0.22)",
            borderRadius: 12,
            background: "rgba(8, 12, 18, 0.24)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 44,
              top: 34,
              fontSize: 32,
              fontWeight: 850,
              letterSpacing: 0,
            }}
          >
            ハフマン符号化: よく出る文字を短くする
          </div>

          <div
            style={{
              position: "absolute",
              left: 44,
              top: 116,
              fontSize: 24,
              color: "#cbd5e1",
              opacity: inputOpacity.use(),
            }}
          >
            元のデータ
          </div>
          <div
            style={{
              position: "absolute",
              left: 174,
              top: 100,
              display: "flex",
              opacity: inputOpacity.use(),
            }}
          >
            {input.map((letter, index) => (
              <div
                key={`${letter}-${index}`}
                style={{
                  width: 52,
                  height: 62,
                  display: "grid",
                  placeItems: "center",
                  fontFamily: '"JetBrains Mono", "Consolas", monospace',
                  fontSize: 46,
                  fontWeight: 900,
                }}
              >
                {letter}
              </div>
            ))}
          </div>

          <CodeTable
            opacity={simpleOpacity.use()}
            title="単純"
            rows={["A=00", "B=01", "C=10", "D=11"]}
            top={205}
          />

          <div style={{ position: "absolute", left: 174, top: 266 }}>
            <BitRow
              segments={simpleSegments}
              opacity={simpleOpacity.use()}
              progress={simpleLength.use()}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 174,
              top: 324,
              width: simpleBarWidth * simpleLength.use(),
              height: 5,
              background: "rgba(238, 247, 255, 0.38)",
              opacity: simpleOpacity.use(),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 174 + simpleBarWidth + 20,
              top: 312,
              fontSize: 22,
              fontWeight: 750,
              color: "#cbd5e1",
              opacity: simpleOpacity.use(),
            }}
          >
            18bit
          </div>

          <div
            style={{
              position: "absolute",
              left: 745,
              top: 112,
              fontSize: 23,
              fontWeight: 800,
              color: "#cbd5e1",
              opacity: freqOpacity.use(),
            }}
          >
            出現回数: A=5 B=2 C=1 D=1
          </div>
          <div style={{ position: "absolute", left: 760, top: 126 }}>
            <TreeLine
              x1={380}
              y1={300}
              x2={320}
              y2={390}
              progress={mergeOne.use()}
            />
            <TreeLine
              x1={380}
              y1={300}
              x2={440}
              y2={390}
              progress={mergeOne.use()}
            />
            <TreeLine
              x1={300}
              y1={200}
              x2={240}
              y2={300}
              progress={mergeTwo.use()}
            />
            <TreeLine
              x1={300}
              y1={200}
              x2={380}
              y2={300}
              progress={mergeTwo.use()}
            />
            <TreeLine
              x1={205}
              y1={95}
              x2={100}
              y2={300}
              progress={mergeThree.use()}
            />
            <TreeLine
              x1={205}
              y1={95}
              x2={300}
              y2={200}
              progress={mergeThree.use()}
            />
            <EdgeLabel x={152} y={198} label="0" opacity={mergeThree.use()} />
            <EdgeLabel x={255} y={144} label="1" opacity={mergeThree.use()} />
            <EdgeLabel x={270} y={250} label="0" opacity={mergeTwo.use()} />
            <EdgeLabel x={340} y={250} label="1" opacity={mergeTwo.use()} />
            <EdgeLabel x={350} y={348} label="0" opacity={mergeOne.use()} />
            <EdgeLabel x={410} y={348} label="1" opacity={mergeOne.use()} />

            <TreeNode
              x={100}
              y={300}
              label="A: 5"
              opacity={freqOpacity.use()}
              color="#67e8f9"
              code="0"
            />
            <TreeNode
              x={240}
              y={300}
              label="B: 2"
              opacity={freqOpacity.use()}
              color="#fde68a"
              code="10"
            />
            <TreeNode
              x={320}
              y={390}
              label="C: 1"
              opacity={freqOpacity.use()}
              code="110"
            />
            <TreeNode
              x={440}
              y={390}
              label="D: 1"
              opacity={freqOpacity.use()}
              code="111"
            />
            <TreeNode x={380} y={300} label="2" opacity={mergeOne.use()} />
            <TreeNode x={300} y={200} label="4" opacity={mergeTwo.use()} />
            <TreeNode
              x={205}
              y={95}
              label="9"
              opacity={mergeThree.use()}
              color="#86efac"
            />
          </div>

          <CodeTable
            opacity={codeOpacity.use()}
            title="ハフマン"
            rows={["A=0", "B=10", "C=110", "D=111"]}
            top={382}
          />

          <div style={{ position: "absolute", left: 174, top: 443 }}>
            <BitRow
              segments={huffmanSegments}
              opacity={huffmanOpacity.use()}
              progress={huffmanLength.use()}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 174,
              top: 501,
              width: huffmanBarWidth * huffmanLength.use(),
              height: 5,
              background: "#86efac",
              opacity: huffmanOpacity.use(),
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 174 + huffmanBarWidth + 20,
              top: 489,
              fontSize: 22,
              fontWeight: 750,
              color: "#bbf7d0",
              opacity: compareOpacity.use(),
            }}
          >
            15bit
          </div>
          <div
            style={{
              position: "absolute",
              left: 44,
              bottom: 44,
              fontSize: 25,
              fontWeight: 850,
              color: "#bbf7d0",
              opacity: compareOpacity.use(),
            }}
          >
            A が多いので、A を 1bit にできる
          </div>
        </div>
      </div>
    </FillFrame>
  )
}

export const Part3 = () => {
  const deflateProgress = useVariable(0)
  const lz77Progress = useVariable(0)

  useAnimation(async (context) => {
    await context.waitUntilClip("Deflate")
    await context.sleep(seconds(1))
    await context.move(deflateProgress).to(1, seconds(1.5), BEZIER_SMOOTH)
    await context.sleep(seconds(0.8))
    await context.move(deflateProgress).to(0, seconds(1.5), BEZIER_SMOOTH)

    await context.waitUntilClip("LZ77")
    await context.move(lz77Progress).to(1, seconds(1.5), BEZIER_SMOOTH)
    await context.sleep(seconds(0.8))
    await context.move(lz77Progress).to(0, seconds(1.5), BEZIER_SMOOTH)
  }, [])

  return (
    <FillFrame>
      <Background />
      <Frame
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        absolute
      >
        <DrawText
          text="Deflate"
          fontUrl="assets/NotoSerifCJKJP-Medium.ttf"
          progress={deflateProgress}
        />
      </Frame>
      <Frame
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        absolute
      >
        <DrawText
          text="LZ77"
          fontUrl="assets/NotoSerifCJKJP-Medium.ttf"
          progress={lz77Progress}
        />
      </Frame>
      <LZ77ReferenceAnimation />
      <HuffmanCodingAnimation />
      <ClipSequence>
        <Clip duration={seconds(0.5)} />
        <Zunda
          text="圧縮アルゴリズム自体に変更はありませんが"
          voice="assets/025_ずんだもん（ノーマル）_圧縮アルゴリズム自….wav"
          after={1}
        />
        <Zunda
          text="せっかくなので解説してみます"
          voice="assets/026_ずんだもん（ノーマル）_せっかくなので解説….wav"
        />
        <Clip duration={1} label="Deflate" />
        <Zunda
          text="Zip圧縮で主に用いられているアルゴリズムはDeflateです"
          voice="assets/027_ずんだもん（ノーマル）_Zip圧縮で主に用….wav"
        />
        <Zunda
          text="Deflateは２つのアルゴリズムを組み合わせた圧縮方式です"
          voice="assets/028_ずんだもん（ノーマル）_Deflateは２….wav"
        />
        <Clip duration={1} label="LZ77" />
        <Zunda
          text="１つ目はLZ77"
          voice="assets/029_ずんだもん（ノーマル）_１つ目はLZ77.wav"
        />
        <Clip duration={1} label="LZ77DataExample" />
        <Zunda
          text="例えばこのようなデータを考えてみる"
          voice="assets/030_ずんだもん（ノーマル）_例えばこのようなデ….wav"
        />
        <Clip duration={1} label="LZ77ScanStart" />
        <Zunda
          text="左から読んでいったときに"
          voice="assets/031_ずんだもん（ノーマル）_左から読んでいった….wav"
          after={1}
        />
        <Clip duration={1} label="LZ77MatchFound" />
        <Zunda
          text="既に前方で見た同じパターンが見つかるのが分かる"
          voice="assets/032_ずんだもん（ノーマル）_既に前方で見た同じ….wav"
          before={seconds(0.2)}
        />
        <Zunda
          text="この同じパターンの部分を前方にあるデータの"
          voice="assets/033_ずんだもん（ノーマル）_この同じパターンの….wav"
        />
        <Clip duration={1} label="LZ77Replace" />
        <Zunda
          text="参照に置き換える"
          voice="assets/034_ずんだもん（ノーマル）_参照に置き換える.wav"
        />
        <Clip duration={1} label="LZ77Compressed" />
        <Zunda
          text="こうすることで繰り返しの多いデータを短縮する"
          voice="assets/035_ずんだもん（ノーマル）_こうすることで繰り….wav"
        />
        <Clip duration={seconds(0.3)} label="LZ77DiagramFadeOut" />
        <Clip duration={seconds(0.2)} label="Huffman" />
        <Zunda
          text="２つ目はハフマン符号化"
          voice="assets/036_ずんだもん（ノーマル）_２つ目はハフマン符….wav"
        />
        <Clip duration={seconds(0.4)} label="HuffmanInput" />
        <Zunda
          text="例としてこのような文字列を考えてみる"
          voice="assets/037_ずんだもん（ノーマル）_例としてこのような….wav"
        />
        <Zunda
          text="アルファベットそれぞれに0と1を割り当てる"
          voice="assets/038_ずんだもん（ノーマル）_アルファベットそれ….wav"
        />
        <Zunda
          text="ただしそれぞれを復元できる形で"
          voice="assets/039_ずんだもん（ノーマル）_ただしそれぞれを復….wav"
          after={1}
        />
        <Clip duration={1} label="HuffmanSimple" />
        <Zunda
          before={seconds(0.2)}
          text="と言われたら単純に考えれば次のようになるはず"
          voice="assets/040_ずんだもん（ノーマル）_と言われたら単純に….wav"
        />
        <Zunda
          text="ただし、これが一番短いとは限らない"
          voice="assets/041_ずんだもん（ノーマル）_ただし、これが一番….wav"
        />
        <Zunda
          text="この0と1を最短に近い割り当て方法を見つける"
          voice="assets/042_ずんだもん（ノーマル）_この0と1を最短に….wav"
          after={1}
        />
        <Zunda
          before={seconds(0.2)}
          text="賢いアルゴリズムをハフマン符号化という"
          voice="assets/043_ずんだもん（ノーマル）_賢いアルゴリズムを….wav"
        />
        <Clip duration={seconds(0.4)} label="HuffmanTree" />
        <Zunda
          text="具体的には出現頻度に注目して木を構築して"
          voice="assets/044_ずんだもん（ノーマル）_具体的には出現頻度….wav"
          after={1}
        />
        <Zunda
          text="決められた順番で0と1を割り当てる"
          voice="assets/045_ずんだもん（ノーマル）_決められた順番で0….wav"
        />
        <Clip duration={seconds(0.4)} label="HuffmanCodes" />
        <Zunda
          text="するとこのようになる"
          voice="assets/046_ずんだもん（ノーマル）_するとこのようになる.wav"
        />
        <Zunda
          text="もっとも頻度の高いAに一番短い0が割り当てられ"
          voice="assets/047_ずんだもん（ノーマル）_もっとも頻度の高い….wav"
        />
        <Clip duration={seconds(0.4)} label="HuffmanCompare" />
        <Zunda
          text="より効率的に短くできているのが分かる"
          voice="assets/048_ずんだもん（ノーマル）_より効率的に短くで….wav"
        />
        <Zunda
          text="元の単純な割り当てと見比べてもかなり短くなっている"
          voice="assets/049_ずんだもん（ノーマル）_元の単純な割り当て….wav"
        />
        <Clip duration={seconds(0.5)} label="HuffmanDiagramFadeOut" />
        <Zunda
          text="以上の要領で2つのアルゴリズムを順番に適用することで"
          voice="assets/050_ずんだもん（ノーマル）_以上の要領で2つの….wav"
          after={1}
        />
        <Zunda
          text="いい感じに圧縮を実現できる"
          voice="assets/051_ずんだもん（ノーマル）_いい感じに圧縮を実….wav"
        />
      </ClipSequence>
      <FadeInOut fadeIn={seconds(0.5)} fadeOut={seconds(0.5)} />
    </FillFrame>
  )
}
