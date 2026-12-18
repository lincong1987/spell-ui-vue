import {
  defineComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from "vue";
import { cn } from "../../lib/utils";

type KeyItem = string | { display: string; key: string };

export interface KbdProps {
  keys?: KeyItem[];
  className?: string;
  active?: boolean;
  listenToKeyboard?: boolean;
}

const keySymbolMap: Record<string, string> = {
  command: "⌘",
  cmd: "⌘",
  control: "⌃",
  ctrl: "⌃",
  alt: "⌥",
  option: "⌥",
  space: "␣",
  arrowleft: "←",
  left: "←",
  arrowdown: "↓",
  down: "↓",
  arrowup: "↑",
  up: "↑",
  arrowright: "→",
  right: "→",
};

const keyHotkeyMap: Record<string, string> = {
  command: "meta",
  cmd: "meta",
  control: "ctrl",
  ctrl: "ctrl",
  alt: "alt",
  option: "alt",
  shift: "shift",
  enter: "enter",
  return: "enter",
  space: "space",
  arrowleft: "left",
  left: "left",
  arrowdown: "down",
  down: "down",
  arrowup: "up",
  up: "up",
  arrowright: "right",
  right: "right",
};

function normalizeEventKey(event: KeyboardEvent): string {
  const key = event.key;
  if (key === " ") return "space";
  if (key === "Control") return "ctrl";
  if (key === "Meta") return "meta";
  if (key === "Alt") return "alt";
  if (key === "Shift") return "shift";
  if (key === "Enter") return "enter";
  if (key === "ArrowLeft") return "left";
  if (key === "ArrowRight") return "right";
  if (key === "ArrowUp") return "up";
  if (key === "ArrowDown") return "down";
  return key.toLowerCase();
}

function normalizeHotkeyPart(item: KeyItem): string {
  const key = (typeof item === "string" ? item : item.key).toLowerCase();
  return keyHotkeyMap[key] ?? key;
}

function matchesCombo(parts: string[], event: KeyboardEvent): boolean {
  if (parts.length === 0) return false;
  const main = parts[parts.length - 1];
  const mods = parts.slice(0, -1);
  const eventKey = normalizeEventKey(event);
  if (eventKey !== main) return false;
  const active = {
    ctrl: event.ctrlKey,
    meta: event.metaKey,
    alt: event.altKey,
    shift: event.shiftKey,
  };
  for (const mod of ["ctrl", "meta", "alt", "shift"] as const) {
    const want = mods.includes(mod);
    const has = active[mod];
    // A modifier key pressed on its own is reported as the main key.
    if (want && !has && main !== mod) return false;
    if (!want && has && main !== mod) return false;
  }
  return true;
}

export const Kbd = defineComponent({
  name: "Kbd",
  props: {
    keys: {
      type: Array as PropType<KeyItem[]>,
      default: () => [],
    },
    className: { type: String, default: undefined },
    active: { type: Boolean, default: false },
    listenToKeyboard: { type: Boolean, default: false },
  },
  setup(props, { attrs }) {
    const isPressed = ref(false);

    const parts = () => props.keys.map(normalizeHotkeyPart);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!props.listenToKeyboard) return;
      if (matchesCombo(parts(), event)) {
        isPressed.value = true;
      }
    };

    const handleKeyUp = () => {
      if (!props.listenToKeyboard) return;
      isPressed.value = false;
    };

    const handleBlur = () => {
      isPressed.value = false;
    };

    let listening = false;
    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);
      window.addEventListener("blur", handleBlur);
    };
    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };

    const sync = () => {
      if (props.listenToKeyboard) start();
      else {
        stop();
        isPressed.value = false;
      }
    };

    onMounted(sync);
    watch(() => props.listenToKeyboard, sync);
    onBeforeUnmount(stop);

    const getKeyDisplay = (item: KeyItem): string => {
      const key = typeof item === "string" ? item : item.display;
      return keySymbolMap[key.toLowerCase()] || key.toUpperCase();
    };

    return () => {
      const isActive = props.active || isPressed.value;
      return (
        <kbd
          {...attrs}
          class={cn(
            "box-border align-text-top whitespace-nowrap select-none cursor-default tracking-tight rounded-[0.35em] min-w-[1.75em] shrink-0 justify-center items-center pb-[0.05em] px-[0.5em] text-[0.75em] font-normal leading-[1.7em] inline-flex relative -top-[0.03em] transition-all duration-100",
            isActive
              ? "bg-background text-foreground translate-y-[0.05em] shadow-[inset_0_0.05em_rgba(255,255,255,0.95),inset_0_0.05em_0.2em_rgba(0,0,0,0.1),0_0_0_0.05em_rgba(0,0,0,0.134)] dark:shadow-[inset_0_0.05em_0.2em_rgba(0,0,0,0.3),0_0_0_0.05em_rgba(255,255,255,0.134)]"
              : "bg-background text-foreground shadow-[inset_0_-0.05em_0.5em_rgba(0,0,0,0.034),inset_0_0.05em_rgba(255,255,255,0.95),inset_0_0.25em_0.5em_rgba(0,0,0,0.034),inset_0_-0.05em_rgba(0,0,0,0.172),0_0_0_0.05em_rgba(0,0,0,0.134),0_0.08em_0.17em_rgba(0,0,0,0.231)] dark:shadow-[inset_0_-0.05em_0.5em_rgba(255,255,255,0.034),inset_0_0.05em_rgba(255,255,255,0.1),inset_0_0.25em_0.5em_rgba(255,255,255,0.034),inset_0_-0.05em_rgba(255,255,255,0.172),0_0_0_0.05em_rgba(255,255,255,0.134),0_0.08em_0.17em_rgba(255,255,255,0.231)]",
            props.className,
            attrs.class as string,
          )}
        >
          {props.keys.map((item, index) => (
            <span key={index} class={index > 0 ? "ml-0.5" : ""}>
              {getKeyDisplay(item)}
            </span>
          ))}
        </kbd>
      );
    };
  },
});
