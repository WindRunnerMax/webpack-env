import type { Op } from "@block-kit/delta";

/** 画布宽度 */
export const WIDTH = 760;
/** 画布高度 */
export const HEIGHT = 1000;
/** 水平内边距 */
export const PADDING_X = 24;
/** 垂直内边距 */
export const PADDING_Y = 24;
/** 最大宽度 */
export const MAX_WIDTH = WIDTH - PADDING_X * 2;
/** 行高倍数 */
export const LINE_HEIGHT = 1.75;
/** 默认字号 */
export const DEFAULT_FONT_SIZE = 15;
/** 字体族 */
export const FONT_FAMILY = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
/** 基线对齐 */
export const BASELINE: CanvasTextBaseline = "alphabetic";
/** 正文颜色 */
export const TEXT_COLOR = "#333333";
/** 绿色强调 */
export const GREEN = "#52b788";
/** 橙色高亮 */
export const ORANGE = "#e8a33d";
/** 蓝色高亮 */
export const BLUE = "#2d8cf0";

/** 图片中描述的文本内容 */
export const CONTENT: Op[] = [
  // 基础文字
  { insert: "默认文字 Hxg，" },
  // 颜色
  { insert: "绿色", attributes: { color: GREEN } },
  { insert: "，" },
  { insert: "橙色", attributes: { color: ORANGE } },
  { insert: "，" },
  { insert: "蓝色", attributes: { color: BLUE } },
  { insert: "\n" },

  // 字号（含一行内混排多字号，验证对齐）
  { insert: "小字 12", attributes: { size: "12" } },
  { insert: " / 默认 15 / " },
  { insert: "大字 26", attributes: { size: "26" } },
  { insert: " / " },
  { insert: "特大 40", attributes: { size: "40" } },
  { insert: "\n" },

  // 斜体
  { insert: "斜体文字 italic", attributes: { italic: "true" } },
  { insert: "，正常文字。" },
  { insert: "\n" },

  // 下划线
  { insert: "下划线文字 underline", attributes: { underline: "true" } },
  { insert: "，正常文字。" },
  { insert: "\n" },

  // 背景高亮（白字蓝底）
  { insert: "背景高亮", attributes: { background: BLUE, color: "#ffffff" } },
  { insert: "，正常文字。" },
  { insert: "\n" },

  // 加粗
  { insert: "加粗文字 bold", attributes: { bold: "true" } },
  { insert: "，正常文字。" },
  { insert: "\n" },

  // 组合：加粗 + 斜体 + 下划线 + 颜色 + 背景
  {
    insert: "组合样式",
    attributes: {
      bold: "true",
      italic: "true",
      underline: "true",
      color: "#ffffff",
      background: ORANGE,
    },
  },
  { insert: "，普通收尾。" },
  { insert: "\n" },

  // 长文本折行 + 段内个别大字，用于验证行高被撑高后各字号的垂直居中对齐
  {
    insert: "这一段较长的文本会按可用宽度自动折行，用来观察折行后的行高计算是否正确。",
  },
  { insert: "大", attributes: { size: "40", color: GREEN } },
  {
    insert:
      "字穿插在长文本中间，它会把所在行的行高撑高，其余默认字号的文字应当在这条更高的行里保持垂直居中，而不是贴着顶部或基线。",
  },
  { insert: "巨", attributes: { size: "56", color: ORANGE } },
  { insert: "这个更大的字再次撑高行高，继续观察居中效果。" },
  { insert: "小", attributes: { size: "12", color: BLUE } },
  {
    insert:
      "字号偏小的字也应与大字号保持同一条垂直中心线。继续补充文本让内容跨越多行，便于对比不同行之间的对齐是否一致。",
  },
];
