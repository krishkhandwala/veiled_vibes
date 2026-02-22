import { twMerge } from "tailwind-merge";

type AvatarProps = {
  alias: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

function getInitials(alias: string) {
  const trimmed = alias.trim();
  if (!trimmed) return "?";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function aliasHue(alias: string) {
  let hash = 0;
  for (let index = 0; index < alias.length; index += 1) {
    hash = (hash << 5) - hash + alias.charCodeAt(index);
    hash |= 0;
  }
  const value = Math.abs(hash) % 360;
  return value;
}

export function Avatar(props: AvatarProps) {
  const { alias, size = "md", className } = props;
  const initials = getInitials(alias);
  const hue = aliasHue(alias);

  const sizeClasses =
    size === "sm" ? "h-8 w-8 text-xs" : size === "lg" ? "h-16 w-16 text-lg" : "h-10 w-10 text-sm";

  return (
    <div
      className={twMerge(
        "relative inline-flex items-center justify-center rounded-full border border-white/10 text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-50 shadow-[0_0_30px_rgba(0,0,0,0.6)]",
        sizeClasses,
        className
      )}
      style={{
        backgroundImage: `radial-gradient(circle at 0% 0%, hsla(${hue}, 85%, 72%, 0.9), transparent 60%), radial-gradient(circle at 100% 100%, hsla(${(hue + 60) % 360}, 90%, 60%, 0.9), transparent 55%)`
      }}
    >
      <span className="drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]">{initials}</span>
    </div>
  );
}

