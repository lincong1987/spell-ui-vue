import {
  Comment,
  Fragment,
  Text,
  isVNode,
  type Slots,
  type VNode,
} from "vue";

/** Concatenate the text content of slot VNodes. */
export function collectText(nodes: VNode[] | undefined): string {
  if (!nodes) return "";
  let out = "";
  for (const node of nodes) {
    if (node.type === Text) {
      out += String(node.children ?? "");
    } else if (node.type === Comment) {
      continue;
    } else if (node.type === Fragment) {
      out += collectText(node.children as VNode[]);
    } else if (Array.isArray(node.children)) {
      out += collectText(node.children as VNode[]);
    } else if (typeof node.children === "string") {
      out += node.children;
    }
  }
  return out;
}

export function slotText(slots: Slots, name = "default"): string {
  return collectText(slots[name]?.());
}

/** Flatten slot content into renderable items (React.Children.toArray-like). */
export function slotItems(
  slots: Slots,
  name = "default",
  filterWhitespace = true,
): VNode[] {
  const out: VNode[] = [];
  const visit = (value: unknown) => {
    if (value == null || typeof value === "boolean") return;
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (typeof value === "string" || typeof value === "number") {
      const text = String(value);
      if (filterWhitespace && text.trim() === "") return;
      out.push({ type: Text, children: text } as VNode);
      return;
    }
    if (!isVNode(value)) return;
    if (value.type === Comment) return;
    if (value.type === Text) {
      const text = String(value.children ?? "");
      if (filterWhitespace && text.trim() === "") return;
      out.push(value);
      return;
    }
    if (value.type === Fragment) {
      visit(value.children);
      return;
    }
    out.push(value);
  };
  visit(slots[name]?.());
  return out;
}

/** Flatten any renderable value into plain text (for prop/slot text). */
export function vnodeText(nodes: VNode[] | undefined): string {
  return collectText(nodes);
}
