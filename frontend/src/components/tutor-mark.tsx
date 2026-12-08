/**
 * Kalpa, the study buddy: a speech bubble with a friendly face and a sprout on
 * top, the talking side of the Kalpavriksha tree. Decorative: pair with text.
 */
export function TutorMark({ className, strokeWidth = 1.7 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      {/* sprout */}
      <path d="M12 5.2V3.4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M12 3.6c.3-1.5 1.6-2.3 3.3-2.1-.2 1.6-1.5 2.5-3.3 2.1Z" fill="currentColor" />
      <path d="M12 4c-.3-1.2-1.3-1.8-2.6-1.7.2 1.2 1.2 1.9 2.6 1.7Z" fill="currentColor" opacity=".55" />
      {/* bubble */}
      <path
        d="M6.5 5.2h11a3.8 3.8 0 0 1 3.8 3.8v6.2a3.8 3.8 0 0 1-3.8 3.8h-5.2l-4 3v-3H6.5a3.8 3.8 0 0 1-3.8-3.8V9a3.8 3.8 0 0 1 3.8-3.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* face */}
      <circle cx="9.2" cy="11.2" r="1.15" fill="currentColor" />
      <circle cx="14.8" cy="11.2" r="1.15" fill="currentColor" />
      <path d="M9.6 14.4c1.4 1.2 3.4 1.2 4.8 0" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

/** The mark in its round badge, used as the bot's avatar. */
export function TutorAvatar({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-violet-deep text-violet-ink ${size === "sm" ? "size-7" : "size-10"}`}
      aria-hidden
    >
      <TutorMark className={size === "sm" ? "size-[18px]" : "size-6"} />
    </span>
  );
}
