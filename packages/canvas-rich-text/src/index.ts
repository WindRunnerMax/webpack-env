import type { AttributeMap } from "@block-kit/delta";
import { Delta } from "@block-kit/delta";

import {
  BASELINE,
  CONTENT,
  DEFAULT_FONT_SIZE,
  HEIGHT,
  LINE_HEIGHT,
  MAX_WIDTH,
  PADDING_X,
  PADDING_Y,
  TEXT_COLOR,
  WIDTH,
} from "./constants";
import { createDeltaWalker, debugReferenceLine, getFontKey, getFontSize } from "./utils";

type Token = {
  char: string;
  attrs?: AttributeMap;
  metrics: TextMetrics;
  font: string;
};

type LineBox = {
  tokens: Token[];
  spacing?: number;
  maxFontSize: number;
  maxMetrics?: TextMetrics;
};

const CACHE: Record<string, TextMetrics> = {};

/** 测量文本 */
const measure = (ctx: CanvasRenderingContext2D, delta: Delta): LineBox[] => {
  const lines: LineBox[] = [];
  let currentWidth = 0;
  let current: LineBox = { tokens: [], maxFontSize: 0 };
  // 刷新结构行内容
  const flash = (eol?: boolean) => {
    if (!eol) {
      // 计算剩余宽度, 分配到行内的 space 之间
      const remain = MAX_WIDTH - currentWidth;
      const spaceCount = current.tokens.length - 1;
      const spaceWidth = remain / spaceCount;
      current.spacing = spaceWidth;
    }
    // 重置当前行内容, 为下一行做准备
    lines.push(current);
    current = { tokens: [], maxFontSize: 0 };
    currentWidth = 0;
  };
  // 设置文本基线
  ctx.textBaseline = BASELINE;
  // 按行处理原始文本
  delta.eachLine(lineDelta => {
    const walker = createDeltaWalker(lineDelta);
    for (const text of walker) {
      if (text.char === "\n") {
        flash(true);
        continue;
      }
      // 测量文本矩阵并缓存
      const font = getFontKey(text.attrs);
      font !== ctx.font && (ctx.font = font);
      const fontKey = `${font}-${text.char}`;
      const metric = CACHE[fontKey] || ctx.measureText(text.char);
      CACHE[fontKey] = metric;
      // 记录最大的字号和文本矩阵
      const fontSize = getFontSize(text.attrs);
      if (current.maxFontSize < fontSize) {
        current.maxFontSize = fontSize;
        current.maxMetrics = metric;
      }
      // 如果当前宽度超过最大宽度, 刷新当前行内容
      if (currentWidth + metric.width > MAX_WIDTH && current.tokens.length > 0) {
        flash();
      }
      // 添加当前字符到当前行内容
      current.tokens.push({ char: text.char, attrs: text.attrs, metrics: metric, font: font });
      currentWidth = currentWidth + metric.width;
    }
  });
  return lines;
};

/** 绘制文本 */
const paint = (ctx: CanvasRenderingContext2D, lines: LineBox[]) => {
  ctx.textBaseline = BASELINE;
  let y = PADDING_Y;
  const x = PADDING_X;
  for (const line of lines) {
    let currentY = y;
    let currentX = x;
    // 基于行高与最大的文字计算基线对齐, 全行统一基线
    const lineHeight = line.maxFontSize * LINE_HEIGHT;
    const ascent = line.maxMetrics?.fontBoundingBoxAscent || DEFAULT_FONT_SIZE;
    const descent = line.maxMetrics?.fontBoundingBoxDescent || 0;
    const halfLeading = (lineHeight - ascent - descent) / 2;
    currentY = currentY + halfLeading + ascent;
    // 逐个字符绘制
    const len = line.tokens.length;
    for (let i = 0; i < len; i++) {
      const prev = line.tokens[i - 1];
      const token = line.tokens[i];
      // 绘制连续背景
      if (prev?.attrs?.background !== token.attrs?.background && token.attrs?.background) {
        const normalHalfLeading = Math.max(0, halfLeading);
        ctx.fillStyle = token.attrs?.background;
        const rectHeight = lineHeight - normalHalfLeading * 2;
        let rectWidth = 0;
        for (let k = i; k < len; k++) {
          const tokenK = line.tokens[k];
          const nextTokenK = line.tokens[k + 1];
          rectWidth = rectWidth + tokenK.metrics.width + (line.spacing || 0);
          if (nextTokenK.attrs?.background !== token.attrs?.background) break;
        }
        ctx.fillRect(currentX, y + normalHalfLeading, rectWidth, rectHeight);
      }
      // 绘制文字
      ctx.font !== token.font && (ctx.font = token.font);
      ctx.fillStyle = token.attrs?.color || TEXT_COLOR;
      ctx.fillText(token.char, currentX, currentY);
      currentX = currentX + token.metrics.width + (line.spacing || 0);
    }
    // 调试用参考线
    debugReferenceLine(ctx, y, lineHeight, ascent, descent);
    y = y + lineHeight;
  }
};

const main = () => {
  const root = document.getElementById("root");
  const delta = new Delta(CONTENT);

  // 离屏测量文本
  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d")!;
  const lines = measure(measureCtx, delta);
  console.log("Line Boxes", lines);

  // 创建画布
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * dpr;
  canvas.height = HEIGHT * dpr;
  canvas.style.width = `${WIDTH}px`;
  canvas.style.height = `${HEIGHT}px`;
  canvas.style.border = "1px solid #e5e5e5";
  root!.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);

  // 绘制文本
  paint(ctx, lines);
};

main();
