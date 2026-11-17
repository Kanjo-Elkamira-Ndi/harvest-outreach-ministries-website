import { isPending } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Renders content text. When the value is still a "[ … ]" development
 * placeholder it is set in muted italic with a dotted underline — visible
 * enough that it can't ship unnoticed, quiet enough not to break the layout.
 * The square brackets are dropped visually; the tooltip explains the status.
 */
export function Pending({
  value,
  className,
  as: Comp = "span",
}: {
  value: string | null | undefined;
  className?: string;
  as?: "span" | "p" | "div";
}) {
  if (!isPending(value)) return <Comp className={className}>{value}</Comp>;
  const text = (value ?? "Content to be provided").replace(/^\s*\[\s*/, "").replace(/\s*\]\s*$/, "");
  return (
    <Comp
      className={cn(
        "italic opacity-75 decoration-current/40 decoration-dotted underline-offset-[5px] [text-decoration-line:underline] [text-decoration-thickness:1px]",
        className,
      )}
      title="Placeholder — awaiting content from the church media team"
      data-placeholder=""
    >
      {text}
    </Comp>
  );
}
