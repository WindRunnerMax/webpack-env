import type { AttributeMap, Delta } from "@block-kit/delta";

import { DEFAULT_FONT_SIZE, FONT_FAMILY, WIDTH } from "./constants";

/** 处理字号 */
export const getFontSize = (attrs?: AttributeMap): number => {
  const size = attrs?.size;
  if (!size) return DEFAULT_FONT_SIZE;
  return Number.parseInt(size, 10) || DEFAULT_FONT_SIZE;
};

/** 处理字体标识 */
export const getFontKey = (attrs?: AttributeMap): string => {
  const italic = attrs?.italic ? "italic" : "normal";
  const bold = attrs?.bold ? "bold" : "normal";
  return `${italic} ${bold} ${getFontSize(attrs)}px ${FONT_FAMILY}`;
};

/** Delta Walker */
export const createDeltaWalker = function* walker(delta: Delta) {
  for (const op of delta.ops) {
    const attrs = op.attributes;
    for (const char of op.insert || "") {
      yield { char, attrs, metric: 0 };
    }
  }
};

export const debugReferenceLine = (
  ctx: CanvasRenderingContext2D,
  y: number,
  lineHeight: number,
  ascent: number,
  descent: number
) => {
  ctx.save();
  ctx.strokeStyle = "rgba(255, 0, 0, 0.6)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  const y1 = y + lineHeight;
  ctx.beginPath();
  ctx.moveTo(0, y1);
  ctx.lineTo(WIDTH, y1);
  ctx.stroke();
  ctx.strokeStyle = "rgba(0, 68, 255, 0.7)";
  const y2 = y + (lineHeight - ascent - descent) / 2 + ascent;
  ctx.beginPath();
  ctx.moveTo(0, y2);
  ctx.lineTo(WIDTH, y2);
  ctx.stroke();
  ctx.restore();
};
