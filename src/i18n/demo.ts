import { watch, type Ref } from "vue";
import { lang, type Lang } from "@/i18n";

// Chinese copy for the English text rendered by demo content and by components'
// built-in UI strings. Split-text demos localize their sample sentences at the
// source (choose()) because their characters are rendered as separate spans.

const ZH: Record<string, string> = {
  // Component built-in UI
  Copied: "已复制",
  "Copy to clipboard": "复制到剪贴板",
  "Show password": "显示密码",
  "Hide password": "隐藏密码",
  Loading: "加载中",
  "Previous slide": "上一张",
  "Next slide": "下一张",
  "Tweet not found": "未找到推文",
  "Verified account": "已验证账号",
  "Copy link": "复制链接",
  "Failed to load Spotify data": "加载 Spotify 数据失败",

  // Shared labels / buttons
  Default: "默认",
  Secondary: "次要",
  Outline: "描边",
  Destructive: "危险",
  Small: "小",
  Large: "大",
  Primary: "主色",
  Button: "按钮",
  "Learn more": "了解更多",
  Slow: "慢",
  Normal: "标准",
  Fast: "快",
  SMALL: "小",
  DEFAULT: "默认",
  LARGE: "大",

  // Colours
  Red: "红色",
  Blue: "蓝色",
  Green: "绿色",
  Yellow: "黄色",
  Purple: "紫色",
  Pink: "粉色",
  Orange: "橙色",
  Cyan: "青色",
  Indigo: "靛蓝",
  Violet: "紫罗兰",
  Rose: "玫瑰",
  Amber: "琥珀",
  Lime: "青柠",
  Emerald: "翠绿",
  Sky: "天蓝",
  Fuchsia: "品红",
  red: "红色",
  blue: "蓝色",
  green: "绿色",
  yellow: "黄色",
  purple: "紫色",
  pink: "粉色",
  orange: "橙色",

  // Input labels
  Username: "用户名",
  Password: "密码",

  // Highlighted text directions
  "From Left": "从左侧",
  "From Right": "从右侧",
  "From Top": "从顶部",
  "From Bottom": "从底部",

  // Keyboard
  "Press M key to activate": "按 M 键激活",
  ENTER: "回车",
  HOLD: "按住",

  // Color selector callback
  "Selected color:": "已选颜色：",

  // Slide up / staggered labels
  "BY WORDS": "按词",
  "BY CHARACTERS": "按字符",
  "BY LINES": "按行",
  "FROM FIRST": "从首词",
  "FROM LAST": "从末词",
  "FROM CENTER": "从中心",
  "FAST:": "快：",
  "NORMAL:": "标准：",
  "SLOW:": "慢：",
  "SMALL STAGGER (0.05s)": "小错峰（0.05s）",
  "NORMAL STAGGER (0.1s)": "标准错峰（0.1s）",
  "LARGE STAGGER (0.2s)": "大错峰（0.2s）",

  // Animated gradient demo
  Animated: "动态",
  Gradient: "渐变",
  Lava: "熔岩",
  Prism: "棱镜",
  Plasma: "等离子",
  Pulse: "脉冲",
  Vortex: "漩涡",
  Mist: "薄雾",

  // Light rays demo
  Beautiful: "绚丽",
  "Light Rays": "光线",
  "Multi Colored": "多彩",

  // Split-text sample copy (kept for fallback when source is not localized)
  "You can just ship things.": "你只管把东西发出去。",
  "You just can ship things.": "你就是可以把东西发出去。",
  "Beautiful animated text": "优美的动态文字",
  "First line": "第一行",
  "Second line": "第二行",
  "Third line": "第三行",

  // Gradient wave / highlighted text
  "Just ship things.": "只管把东西发出去。",
  "ship things.": "把东西发出去。",

  // Shimmer text
  "Thinking longer for a better answer": "思考更久，只为更好的答案",

  // Text marquee
  Tomato: "番茄",
  Apple: "苹果",
  Carrot: "胡萝卜",
  Lettuce: "生菜",
  Onion: "洋葱",

  // Marquee notifications
  "New message received": "收到新消息",
  "Upload completed": "上传完成",
  "Meeting starting soon": "会议即将开始",
  "Task completed": "任务已完成",
  "New follower": "有新粉丝",
  "System update available": "有系统更新可用",

  // Marquee user roles
  "Product Manager": "产品经理",
  "Software Engineer": "软件工程师",
  "UX Designer": "UX 设计师",
  "Data Scientist": "数据科学家",
  "Marketing Lead": "市场负责人",
  "DevOps Engineer": "DevOps 工程师",
  "Design Engineer": "设计工程师",
  "QA Specialist": "QA 专员",

  // Logos carousel
  "3 LOGOS PER ROW": "每行 3 个标志",

  // Tilt card
  "John Doe": "张三",
  "Exp.": "有效期",

  // Animated checkbox
  "Implement Checkbox": "实现复选框",
  "Write documentation": "编写文档",
  "Add tests": "添加测试",

  // Perspective book
  "Your complete platform for the Design.": "为你打造的完整设计平台。",
  "The Art of Doing Science and Engineering": "科学工程的艺术",
  Richard: "理查德",
  "W. Hamming": "W. 汉明",
};

const PATTERNS: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^Select (.+) color$/, (m) => `选择${ZH[m[1]] ?? `${m[1]}色`}`],
  [/^QR code for (.+)$/, (m) => `二维码：${m[1]}`],
  [
    /^(SLOW|NORMAL|FAST) \(([\d.]+)\)$/,
    (m) => `${({ SLOW: "慢", NORMAL: "标准", FAST: "快" } as Record<string, string>)[m[1]]}（${m[2]}）`,
  ],
  [/^Speed: ([\d.]+)$/, (m) => `速度：${m[1]}`],
  [/^(\d+) min ago$/, (m) => `${m[1]} 分钟前`],
  [/^(\d+) LOGOS PER ROW$/, (m) => `每行 ${m[1]} 个标志`],
  [/^(.+) logo$/, (m) => `${m[1]} 标志`],
];

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function translateString(raw: string, locale: Lang): string {
  if (locale === "en" || !raw) return raw;
  const leading = raw.match(/^\s*/)?.[0] ?? "";
  const trailing = raw.match(/\s*$/)?.[0] ?? "";
  const core = normalize(raw);
  if (!core) return raw;
  let translated = ZH[core];
  if (translated === undefined) {
    for (const [pattern, build] of PATTERNS) {
      const m = core.match(pattern);
      if (m) {
        translated = build(m);
        break;
      }
    }
  }
  if (translated === undefined || translated === core) return raw;
  return `${leading}${translated}${trailing}`;
}

const SKIP_TAGS = new Set([
  "STYLE",
  "SCRIPT",
  "CODE",
  "PRE",
  "TEXTAREA",
  "NOSCRIPT",
]);
const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const;

type TextRecord = { orig: string; applied: string };
type AttrRecord = { orig: string; applied: string };

const textRecords = new WeakMap<Text, TextRecord>();
const attrRecords = new WeakMap<Element, Record<string, AttrRecord>>();

function isSkipped(el: Element): boolean {
  return SKIP_TAGS.has(el.tagName) || el.closest("[data-no-i18n]") !== null;
}

function applyTextNode(node: Text, locale: Lang) {
  const parent = node.parentElement;
  if (parent && isSkipped(parent)) return;
  const current = node.nodeValue ?? "";
  if (!current) return;
  const rec = textRecords.get(node);
  if (!rec || current !== rec.applied) {
    const orig = current;
    const target = translateString(orig, locale);
    textRecords.set(node, { orig, applied: target });
    if (target !== current) node.nodeValue = target;
    return;
  }
  if (locale === "en") {
    if (current !== rec.orig) {
      node.nodeValue = rec.orig;
      rec.applied = rec.orig;
    }
    return;
  }
  const target = translateString(rec.orig, locale);
  rec.applied = target;
  if (target !== current) node.nodeValue = target;
}

function applyAttributes(el: Element, locale: Lang) {
  if (isSkipped(el)) return;
  let recs = attrRecords.get(el);
  for (const name of ATTRS) {
    const current = el.getAttribute(name);
    if (current === null) continue;
    if (!recs) {
      recs = {};
      attrRecords.set(el, recs);
    }
    const rec = recs[name];
    if (!rec || current !== rec.applied) {
      const orig = current;
      const target = translateString(orig, locale);
      recs[name] = { orig, applied: target };
      if (target !== current) el.setAttribute(name, target);
      continue;
    }
    if (locale === "en") {
      if (current !== rec.orig) {
        el.setAttribute(name, rec.orig);
        rec.applied = rec.orig;
      }
      continue;
    }
    const target = translateString(rec.orig, locale);
    rec.applied = target;
    if (target !== current) el.setAttribute(name, target);
  }
}

function applyTree(root: Element, locale: Lang) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    applyTextNode(node as Text, locale);
    node = walker.nextNode();
  }
  applyAttributes(root, locale);
  for (const el of Array.from(root.querySelectorAll("*"))) {
    applyAttributes(el, locale);
  }
}

/**
 * Keeps the rendered demo text and attributes in sync with the active
 * language, including nodes inserted later by interactive components.
 */
export function useDemoLocalizer(root: Ref<HTMLElement | null>) {
  let observer: MutationObserver | null = null;
  let applying = false;

  const translate = () => {
    const el = root.value;
    if (!el) return;
    applying = true;
    observer?.disconnect();
    applyTree(el, lang.value);
    observer?.observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    });
    applying = false;
  };

  const start = (el: HTMLElement | null) => {
    observer?.disconnect();
    observer = null;
    if (!el) return;
    translate();
    observer = new MutationObserver(() => {
      if (applying) return;
      const target = root.value;
      if (!target) return;
      applying = true;
      observer?.disconnect();
      applyTree(target, lang.value);
      observer?.observe(target, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [...ATTRS],
      });
      applying = false;
    });
    observer.observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    });
  };

  watch(
    root,
    (el) => {
      start(el);
    },
    { flush: "post" },
  );
  watch(lang, translate, { flush: "post" });
}
