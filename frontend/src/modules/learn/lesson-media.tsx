"use client";

import {
  ArrowsOut,
  ArrowSquareOut,
  BookOpen,
  CheckCircle,
  Lightbulb,
  ListBullets,
  ListChecks,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Play,
  PlayCircle,
  VideoCamera,
  X,
  YoutubeLogo,
} from "@phosphor-icons/react/ssr";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { useIsStaff } from "@/components/session-user";
import type { Explanation } from "@/lib/explanation";
import { PracticeMarkdown } from "@/modules/practice/practice-markdown";
import { ExplanationView } from "./explanation-view";
import { PopQuizEditor } from "./pop-quiz-editor";

/**
 * "Watch & read": the chapter's YouTube explanations beside its textbook pages.
 * Wide screens show both side by side; phones get Video / Textbook tabs.
 * Videos come in the student's medium first. How far they watch is saved.
 */

type Medium = "en" | "ta";
type LessonVideo = {
  id: number;
  kind: "lesson" | "qa";
  title: string;
  youtubeId: string | null;
  playlistId: string | null;
  medium: Medium;
  unitTitle?: string;
};
type PopOption = { key: string; text: string };
type StudentPopQuestion = {
  id: number;
  videoId: number;
  chapterId: string;
  atSeconds: number;
  question: string;
  options: PopOption[];
};
type LessonData = {
  medium: Medium;
  otherMedium: Medium | null;
  videos: LessonVideo[];
  subjectVideos: LessonVideo[];
  textbook: { id: number; title: string; startPage: number; endPage: number; pages: number | null; url: string } | null;
  watched: Record<number, { seconds: number; completed: boolean }>;
  popQuestions?: StudentPopQuestion[];
  explanation: { medium: Medium; status: "draft" | "published"; data: Explanation } | null;
};

export const COPY = {
  en: {
    title: "Lesson",
    explain: "Explain",
    practice: "Exercises",
    video: "Video",
    textbook: "Textbook",
    loading: "Loading the lesson…",
    failed: "Couldn't load this lesson's videos. Check the internet connection.",
    retry: "Try again",
    noVideo: "Videos for this chapter are being added.",
    noBook: "Textbook pages for this chapter are being added.",
    play: (t: string) => `Play: ${t}`,
    playlist: "Playlist",
    qa: "Q & A",
    watched: "Watched",
    videosIn: "Videos in this chapter",
    subjectWide: "More videos for this subject",
    medium: { en: "English medium", ta: "Tamil medium" },
    switchTo: (m: string) => `Show ${m} videos`,
    pages: (a: number, b: number) => (a === b ? `Page ${a}` : `Pages ${a}–${b}`),
    page: (n: number) => `Page ${n}`,
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    openBook: "Open the full book",
    expand: "Full screen",
    closeBook: "Close full screen",
    ytTitle: "More videos from YouTube",
    ytLead: "Explanation videos for this lesson, with YouTube's strict safe search. Tap one to watch it here.",
    ytFailed: "Couldn't load YouTube videos right now.",
    ytNone: "No videos found for this lesson.",
    ytClose: "Close video",
    bookFailed: "The textbook couldn't be shown here.",
    readingPages: "Loading pages…",
    popTitle: "Quick check",
    popCorrect: "Correct!",
    popWrong: (k: string) => `Not quite — the answer is (${k}).`,
    popWhy: "Why",
    popContinue: "Continue video",
    popSaving: "Checking…",
    popError: "Couldn't check your answer. Try again or continue.",
  },
  ta: {
    title: "பாடம்",
    explain: "விளக்கம்",
    practice: "பயிற்சிகள்",
    video: "காணொளி",
    textbook: "பாடநூல்",
    loading: "பாடம் ஏற்றப்படுகிறது…",
    failed: "இந்தப் பாடத்தின் காணொளிகளை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபாருங்கள்.",
    retry: "மீண்டும் முயல்",
    noVideo: "இந்தப் பகுதிக்கான காணொளிகள் சேர்க்கப்பட்டு வருகின்றன.",
    noBook: "இந்தப் பகுதிக்கான பாடநூல் பக்கங்கள் சேர்க்கப்பட்டு வருகின்றன.",
    play: (t: string) => `இயக்கு: ${t}`,
    playlist: "பிளேலிஸ்ட்",
    qa: "வினா-விடை",
    watched: "பார்த்தது",
    videosIn: "இந்தப் பகுதியின் காணொளிகள்",
    subjectWide: "இந்தப் பாடத்துக்கான மேலும் காணொளிகள்",
    medium: { en: "ஆங்கில வழி", ta: "தமிழ் வழி" },
    switchTo: (m: string) => `${m} காணொளிகளைக் காட்டு`,
    pages: (a: number, b: number) => (a === b ? `பக்கம் ${a}` : `பக்கங்கள் ${a}–${b}`),
    page: (n: number) => `பக்கம் ${n}`,
    zoomIn: "பெரிதாக்கு",
    zoomOut: "சிறிதாக்கு",
    openBook: "முழு நூலைத் திற",
    expand: "முழுத் திரை",
    closeBook: "முழுத் திரையை மூடு",
    ytTitle: "YouTube-இலிருந்து மேலும் காணொளிகள்",
    ytLead: "இந்தப் பாடத்துக்கான விளக்கக் காணொளிகள், YouTube-இன் கடுமையான பாதுகாப்புத் தேடலுடன். ஒன்றைத் தொட்டு இங்கேயே பாருங்கள்.",
    ytFailed: "இப்போது YouTube காணொளிகளை ஏற்ற முடியவில்லை.",
    ytNone: "இந்தப் பாடத்துக்குக் காணொளிகள் கிடைக்கவில்லை.",
    ytClose: "காணொளியை மூடு",
    bookFailed: "பாடநூலை இங்கே காட்ட முடியவில்லை.",
    readingPages: "பக்கங்கள் ஏற்றப்படுகின்றன…",
    popTitle: "விரைவு வினா",
    popCorrect: "சரி!",
    popWrong: (k: string) => `இல்லை — சரியான விடை (${k}).`,
    popWhy: "ஏன்",
    popContinue: "காணொளியைத் தொடர்",
    popSaving: "சரிபார்க்கிறது…",
    popError: "விடையைச் சரிபார்க்க முடியவில்லை. மீண்டும் முயலவும் அல்லது தொடரவும்.",
  },
} as const;

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

type Tab = "explain" | "video" | "book" | "practice";

/** The lesson in tabs: explanation, video, textbook, exercises (`exercises` is rendered by the caller). */
export function LessonMedia({ chapterId, exercises }: { chapterId: string; exercises: React.ReactNode }) {
  const { locale } = useLocale();
  const isStaff = useIsStaff();
  const c = COPY[locale];
  const [medium, setMedium] = useState<Medium | null>(null);
  const [state, setState] = useState<
    { status: "loading" } | { status: "error" } | { status: "ready"; data: LessonData }
  >({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState<Tab>("explain");
  const panels = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<LessonVideo | null>(null);
  const tabsId = useId();

  useEffect(() => {
    let alive = true;
    fetch(`/api/lesson/${encodeURIComponent(chapterId)}${medium ? `?medium=${medium}` : ""}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as LessonData;
        if (!alive) return;
        setState({ status: "ready", data });
        // Start at the first video not yet watched.
        const list = [...data.videos, ...data.subjectVideos];
        setCurrent(list.find((v) => !data.watched[v.id]?.completed) ?? list[0] ?? null);
      })
      .catch(() => alive && setState({ status: "error" }));
    return () => {
      alive = false;
    };
  }, [chapterId, medium, attempt]);

  const markWatched = useCallback((videoId: number, seconds: number, completed: boolean) => {
    setState((s) =>
      s.status === "ready"
        ? {
            ...s,
            data: {
              ...s.data,
              watched: {
                ...s.data.watched,
                [videoId]: {
                  seconds: Math.max(seconds, s.data.watched[videoId]?.seconds ?? 0),
                  completed: completed || Boolean(s.data.watched[videoId]?.completed),
                },
              },
            },
          }
        : s,
    );
  }, []);

  if (state.status === "loading") {
    return (
      <section aria-busy="true" className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <span className="sr-only">{c.loading}</span>
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="aspect-video animate-pulse rounded-2xl bg-line/60 motion-reduce:animate-none" />
          <div className="hidden h-full min-h-48 animate-pulse rounded-2xl bg-line/40 motion-reduce:animate-none lg:block" />
        </div>
      </section>
    );
  }
  if (state.status === "error") {
    return (
      <section
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 text-sm sm:p-6"
      >
        <span>{c.failed}</span>
        <button
          type="button"
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((n) => n + 1);
          }}
          className={`min-h-11 rounded-xl border border-line-strong px-4 font-semibold hover:bg-violet/[0.08] ${FOCUS}`}
        >
          {c.retry}
        </button>
      </section>
    );
  }

  const { data } = state;
  const hasVideo = data.videos.length + data.subjectVideos.length > 0;
  const tabs = [
    ...(data.explanation ? ([["explain", c.explain, Lightbulb]] as const) : []),
    ["video", c.video, PlayCircle],
    ["book", c.textbook, BookOpen],
    ["practice", c.practice, ListChecks],
  ] as const;
  const active = tabs.some(([id]) => id === tab) ? tab : tabs[0][0];
  const pick = (id: Tab) => {
    setTab(id);
    // Hidden panels stay mounted, so stop any YouTube video (ours or a search result) from playing on behind the new tab.
    if (id !== "video")
      panels.current?.querySelectorAll("iframe").forEach((f) => f.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*"));
    // Long panel scrolled away: bring the new panel's top back under the tabs.
    if (panels.current && panels.current.getBoundingClientRect().top < 0) panels.current.scrollIntoView({ block: "start" });
  };
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const id = tabs[(to + tabs.length) % tabs.length]![0];
    pick(id);
    document.getElementById(`${tabsId}-${id}`)?.focus();
  };
  const panel = (id: Tab, children: React.ReactNode) => (
    <div role="tabpanel" id={`${tabsId}-${id}-panel`} aria-labelledby={`${tabsId}-${id}`} hidden={active !== id} className="min-w-0">
      {children}
    </div>
  );

  return (
    <>
      <section aria-label={c.title} className="flex flex-col gap-4">
        {/* One part of the lesson at a time; the bar stays under the header while scrolling. */}
        <div className="sticky top-16 z-[5] -mx-1 flex flex-wrap items-center gap-2 bg-bg/95 px-1 py-2 backdrop-blur supports-[backdrop-filter]:bg-bg/85">
          <div role="tablist" aria-label={c.title} className="grid min-w-0 flex-1 auto-cols-fr grid-flow-col gap-1 rounded-2xl border border-line bg-surface p-1">
            {tabs.map(([id, label, Icon], i) => (
              <button
                key={id}
                role="tab"
                type="button"
                id={`${tabsId}-${id}`}
                aria-selected={active === id}
                aria-controls={`${tabsId}-${id}-panel`}
                tabIndex={active === id ? 0 : -1}
                onClick={() => pick(id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-xs font-semibold transition-colors sm:flex-row sm:gap-2 sm:text-sm ${FOCUS} ${
                  active === id ? "bg-purple-600 text-white" : "text-muted hover:text-text"
                }`}
              >
                <Icon size={18} aria-hidden className="shrink-0" />
                <span className="max-w-full truncate">{label}</span>
              </button>
            ))}
          </div>
          {data.otherMedium && (
            <button
              type="button"
              onClick={() => {
                setState({ status: "loading" });
                setMedium(data.otherMedium);
              }}
              className={`min-h-11 rounded-xl border border-line-strong px-3 text-sm font-medium hover:bg-violet/[0.08] ${FOCUS}`}
            >
              {c.switchTo(c.medium[data.otherMedium])}
            </button>
          )}
        </div>
        <div ref={panels} className="scroll-mt-36">
          {data.explanation &&
            panel(
              "explain",
              <ExplanationView
                data={data.explanation.data}
                lang={data.explanation.medium}
                fallbackFrom={data.explanation.medium !== data.medium ? data.medium : undefined}
              />,
            )}
          {panel(
            "video",
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-6">
              {current ? (
                <VideoPlayer
                  key={current.id}
                  video={current}
                  popQuestions={(data.popQuestions ?? []).filter((q) => q.videoId === current.id)}
                  onProgress={markWatched}
                />
              ) : (
                <Empty icon="video" text={c.noVideo} />
              )}
              {hasVideo && (
                <VideoList videos={data.videos} subjectVideos={data.subjectVideos} current={current} watched={data.watched} onPick={(v) => setCurrent(v)} />
              )}
              <YouTubeSearch chapterId={chapterId} medium={data.medium} />
            </div>,
          )}
          {panel(
            "book",
            <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
              {data.textbook ? <TextbookReader book={data.textbook} /> : <Empty icon="book" text={c.noBook} />}
            </div>,
          )}
          {panel("practice", exercises)}
        </div>
      </section>
      {isStaff && (
        <PopQuizEditor
          chapterId={chapterId}
          medium={data.medium}
          videos={[...data.videos, ...data.subjectVideos]}
          onChanged={() => setAttempt((n) => n + 1)}
        />
      )}
    </>
  );
}

function Empty({ icon, text }: { icon: "video" | "book"; text: string }) {
  const Icon = icon === "video" ? VideoCamera : BookOpen;
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line bg-bg/30 p-6 text-center text-sm text-muted">
      <Icon size={26} aria-hidden className="text-violet" />
      {text}
    </div>
  );
}

// --- Video list -------------------------------------------------------------

function VideoList({
  videos,
  subjectVideos,
  current,
  watched,
  onPick,
}: {
  videos: LessonVideo[];
  subjectVideos: LessonVideo[];
  current: LessonVideo | null;
  watched: LessonData["watched"];
  onPick: (v: LessonVideo) => void;
}) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const row = (v: LessonVideo, n: number) => {
    const active = current?.id === v.id;
    const done = watched[v.id]?.completed;
    return (
      <li key={v.id}>
        <button
          type="button"
          onClick={() => onPick(v)}
          aria-current={active ? "true" : undefined}
          className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${FOCUS} ${
            active ? "bg-violet/15 font-semibold" : "hover:bg-violet/[0.07]"
          }`}
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg/60 text-xs tabular-nums">
            {done ? <CheckCircle size={18} weight="fill" className="text-success" aria-label={c.watched} /> : n}
          </span>
          <span className="min-w-0 flex-1">
            <span className="line-clamp-2">{v.title}</span>
            {v.unitTitle && v.unitTitle !== v.title && (
              <span className="block truncate text-xs font-normal text-muted">{v.unitTitle}</span>
            )}
          </span>
          {v.kind === "qa" && (
            <span className="shrink-0 rounded-md bg-surface-2 px-1.5 py-0.5 text-[11px]">{c.qa}</span>
          )}
          {v.playlistId && (
            <span className="shrink-0 rounded-md bg-surface-2 px-1.5 py-0.5 text-[11px]">{c.playlist}</span>
          )}
        </button>
      </li>
    );
  };
  return (
    <div className="flex flex-col gap-2">
      {videos.length > 0 && (
        <nav aria-label={c.videosIn}>
          <p className="mb-1 flex items-center gap-1.5 px-1 text-xs font-medium text-muted">
            <ListBullets size={14} aria-hidden /> {c.videosIn}
          </p>
          <ol className="flex max-h-72 flex-col gap-0.5 overflow-y-auto pr-1">{videos.map((v, i) => row(v, i + 1))}</ol>
        </nav>
      )}
      {subjectVideos.length > 0 && (
        <nav aria-label={c.subjectWide}>
          <p className="mb-1 px-1 text-xs font-medium text-muted">{c.subjectWide}</p>
          <ul className="flex flex-col gap-0.5">{subjectVideos.map((v, i) => row(v, videos.length + i + 1))}</ul>
        </nav>
      )}
    </div>
  );
}

// --- YouTube player -----------------------------------------------------------

type YTPlayer = {
  getCurrentTime(): number;
  getDuration(): number;
  pauseVideo(): void;
  playVideo(): void;
  destroy(): void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: { onReady?: () => void; onStateChange?: (e: { data: number; target: YTPlayer }) => void };
    },
  ) => YTPlayer;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApi: Promise<YTNamespace> | null = null;
/** Loads YouTube's player script once, only when a student presses play. */
function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  ytApi ??= new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT!);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      ytApi = null;
      reject(new Error("youtube"));
    };
    document.head.appendChild(s);
  });
  return ytApi;
}

function report(videoId: number, seconds: number, duration: number) {
  void fetch("/api/lesson/watch", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId, seconds, duration }),
    keepalive: true,
  }).catch(() => {});
}

/**
 * Shows the video's picture first and loads YouTube only on "Play", so opening a
 * chapter stays fast on slow connections. Uses youtube-nocookie.com.
 */
function VideoPlayer({
  video,
  popQuestions,
  onProgress,
}: {
  video: LessonVideo;
  popQuestions: StudentPopQuestion[];
  onProgress: (id: number, seconds: number, completed: boolean) => void;
}) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [activePop, setActivePop] = useState<StudentPopQuestion | null>(null);
  const [popPick, setPopPick] = useState<string | null>(null);
  const [popChecking, setPopChecking] = useState(false);
  const [popResult, setPopResult] = useState<{ right: boolean; answer: string; explanation: string } | null>(null);
  const [popError, setPopError] = useState(false);

  const host = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const popQuestionsRef = useRef(popQuestions);
  popQuestionsRef.current = popQuestions;
  const activePopRef = useRef<StudentPopQuestion | null>(null);
  activePopRef.current = activePop;
  const answeredIdsRef = useRef<Set<number>>(new Set());
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    answeredIdsRef.current = new Set();
    lastTimeRef.current = 0;
    setActivePop(null);
    setPopPick(null);
    setPopResult(null);
    setPopError(false);
  }, [video.id]);

  useEffect(() => {
    if (!started || !host.current) return;
    let player: YTPlayer | null = null;
    // The player's methods only exist once YouTube says it is ready.
    let ready = false;
    let timer: ReturnType<typeof setInterval> | null = null;
    let popTimer: ReturnType<typeof setInterval> | null = null;
    let cancelled = false;
    const send = () => {
      if (!player || !ready) return;
      const t = player.getCurrentTime();
      const d = player.getDuration();
      if (d > 0) {
        report(video.id, t, d);
        onProgress(video.id, t, t >= d * 0.9);
      }
    };
    const checkPop = () => {
      if (!player || !ready || activePopRef.current) return;
      const now = player.getCurrentTime();
      const prev = lastTimeRef.current;
      lastTimeRef.current = now;
      if (now < prev) return; // sought backwards
      for (const q of popQuestionsRef.current) {
        if (answeredIdsRef.current.has(q.id)) continue;
        const crossed = (prev < q.atSeconds && now >= q.atSeconds && now - prev <= 2.5) || (q.atSeconds === 0 && prev === 0 && now >= 0.2);
        if (crossed) {
          player.pauseVideo();
          setPopPick(null);
          setPopResult(null);
          setPopError(false);
          setActivePop(q);
          break;
        }
      }
    };
    const mount = document.createElement("div");
    host.current.appendChild(mount);
    loadYouTube()
      .then((YT) => {
        if (cancelled) return;
        player = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          ...(video.youtubeId ? { videoId: video.youtubeId } : {}),
          playerVars: {
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            modestbranding: 1,
            hl: locale,
            ...(video.playlistId ? { listType: "playlist", list: video.playlistId } : {}),
          },
          events: {
            onReady: () => {
              ready = true;
              playerRef.current = player;
            },
            onStateChange: (e) => {
              if (e.data === YT.PlayerState.PLAYING) {
                lastTimeRef.current = player?.getCurrentTime() ?? 0;
                timer ??= setInterval(send, 15_000);
                popTimer ??= setInterval(checkPop, 400);
              } else {
                if (timer) clearInterval(timer);
                timer = null;
                if (popTimer) clearInterval(popTimer);
                popTimer = null;
                if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) send();
              }
            },
          },
        });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      if (popTimer) clearInterval(popTimer);
      send();
      playerRef.current = null;
      if (typeof player?.destroy === "function") player.destroy();
      mount.remove();
    };
  }, [started, video, locale, onProgress]);

  const answerPop = async (key: string) => {
    if (!activePop || popChecking || popResult) return;
    setPopPick(key);
    setPopChecking(true);
    setPopError(false);
    try {
      const r = await fetch("/api/pop-quiz/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: activePop.id, selectedKey: key }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { right: boolean; answer: string; explanation: string };
      answeredIdsRef.current.add(activePop.id);
      setPopResult(d);
    } catch {
      setPopError(true);
    } finally {
      setPopChecking(false);
    }
  };

  const resumeVideo = () => {
    if (activePop) answeredIdsRef.current.add(activePop.id);
    setActivePop(null);
    setPopPick(null);
    setPopResult(null);
    setPopError(false);
    playerRef.current?.playVideo();
  };

  const watchUrl = video.youtubeId
    ? `https://www.youtube.com/watch?v=${video.youtubeId}`
    : `https://www.youtube.com/playlist?list=${video.playlistId}`;

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        {started && !failed ? (
          <div
            ref={host}
            className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full [&_iframe]:h-full [&_iframe]:w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => (failed ? window.open(watchUrl, "_blank", "noopener") : setStarted(true))}
            aria-label={c.play(video.title)}
            className={`group absolute inset-0 grid place-items-center ${FOCUS}`}
          >
            {video.youtubeId && (
              // eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail; next/image would need the domain configured
              <img
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
              />
            )}
            <span className="relative grid size-16 place-items-center rounded-full bg-purple-600 text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none">
              <Play size={28} weight="fill" aria-hidden />
            </span>
          </button>
        )}
        {activePop && (
          <div
            role="dialog"
            aria-label={c.popTitle}
            className="absolute inset-0 z-20 flex flex-col justify-center overflow-y-auto bg-surface/95 p-4 backdrop-blur-sm sm:p-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">{c.popTitle}</p>
            <div className="mt-2 text-sm font-medium sm:text-base">
              <PracticeMarkdown text={activePop.question} />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {activePop.options.map((opt) => {
                const picked = popPick === opt.key;
                const isAnswer = popResult?.answer === opt.key;
                const cls = popResult
                  ? isAnswer
                    ? "border-success bg-success/15 font-semibold"
                    : picked
                      ? "border-danger bg-danger/15"
                      : "border-line opacity-60"
                  : picked
                    ? "border-violet bg-violet/15"
                    : "border-line hover:bg-violet/[0.08]";
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={popChecking || Boolean(popResult)}
                    onClick={() => void answerPop(opt.key)}
                    className={`flex min-h-10 items-start gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${FOCUS} ${cls}`}
                  >
                    <span className="font-mono text-xs font-bold uppercase text-muted">({opt.key})</span>
                    <span className="min-w-0 flex-1">
                      <PracticeMarkdown text={opt.text} />
                    </span>
                  </button>
                );
              })}
            </div>
            {popChecking && <p className="mt-3 text-xs text-muted">{c.popSaving}</p>}
            {popError && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-danger">{c.popError}</p>
                <button type="button" onClick={resumeVideo} className={`min-h-9 rounded-lg border border-line px-3 text-xs font-semibold ${FOCUS}`}>
                  {c.popContinue}
                </button>
              </div>
            )}
            {popResult && (
              <div className="mt-3 flex flex-col gap-2 rounded-xl border border-line bg-bg/60 p-3 text-sm">
                <p className={popResult.right ? "font-semibold text-success" : "font-semibold text-danger"}>
                  {popResult.right ? c.popCorrect : c.popWrong(popResult.answer)}
                </p>
                {popResult.explanation && (
                  <p className="text-xs text-muted">
                    <span className="font-semibold text-text">{c.popWhy}: </span>
                    {popResult.explanation}
                  </p>
                )}
                <button
                  type="button"
                  onClick={resumeVideo}
                  className={`mt-1 w-fit rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-700 ${FOCUS}`}
                >
                  {c.popContinue}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="min-w-0 flex-1 text-sm font-semibold">{video.title}</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 rounded text-xs text-muted hover:text-text ${FOCUS}`}
        >
          YouTube <ArrowSquareOut size={12} aria-hidden />
        </a>
      </div>
    </div>
  );
}

// --- Textbook reader -----------------------------------------------------------

type PdfDoc = { numPages: number; getPage(n: number): Promise<PdfPage> };
type PdfPage = {
  getViewport(o: { scale: number }): { width: number; height: number };
  render(o: {
    canvasContext: CanvasRenderingContext2D;
    viewport: { width: number; height: number };
    canvas: HTMLCanvasElement;
  }): { promise: Promise<void>; cancel(): void };
};

/**
 * Shows only the chapter's pages of the textbook, drawing each page when it
 * scrolls into view. pdf.js fetches just the bytes those pages need.
 */
function TextbookReader({ book }: { book: NonNullable<LessonData["textbook"]> }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(0);
  const [ratio, setRatio] = useState(1.414);
  const [full, setFull] = useState(false);
  const [loadedMb, setLoadedMb] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  // Full screen is a history entry, so the phone's Back button closes it.
  useEffect(() => {
    if (!full) return;
    window.history.pushState({ bookFull: true }, "");
    const onPop = () => setFull(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && window.history.back();
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, [full]);
  const last = Math.min(book.endPage, book.pages ?? book.endPage);
  const pages = Array.from({ length: Math.max(0, last - book.startPage + 1) }, (_, i) => book.startPage + i);

  // Starts on lesson open, even while the Textbook tab is hidden, so the book is ready when it's opened.
  useEffect(() => {
    let alive = true;
    // The loading task owns the worker and the download; destroying it frees both.
    let task: { promise: Promise<unknown>; destroy(): Promise<void> } | null = null;
    (async () => {
      const pdfjs = await import("pdfjs-dist");
      if (!alive) return;
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      // Follow the redirect to the storage link once, so each page chunk skips our server.
      // shortcut: the link lasts at least a day; reopen the chapter after that, or fetch a fresh link on 403.
      const probe = await fetch(book.url, { headers: { Range: "bytes=0-0" } });
      if (!alive) return;
      const loading = pdfjs.getDocument({
        url: probe.ok ? probe.url : book.url,
        disableAutoFetch: true,
        disableStream: true,
        rangeChunkSize: 128 * 1024,
      });
      task = loading;
      loading.onProgress = (p: { loaded: number }) => alive && setLoadedMb(p.loaded / 1e6);
      const loaded = (await loading.promise) as unknown as PdfDoc;
      if (!alive) return;
      const first = await loaded.getPage(book.startPage);
      const vp = first.getViewport({ scale: 1 });
      setRatio(vp.height / vp.width);
      setDoc(loaded);
    })().catch(() => alive && setFailed(true));
    return () => {
      alive = false;
      void task?.destroy().catch(() => {});
    };
  }, [book.url, book.startPage]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry!.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pageWidth = Math.max(200, Math.round((width - 8) * zoom));

  return (
    <div className={full ? "fixed inset-0 z-[70] flex flex-col gap-2 bg-bg p-2 sm:p-4" : "flex h-full flex-col gap-2"} role={full ? "dialog" : undefined} aria-modal={full || undefined} aria-label={full ? book.title : undefined}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="min-w-0">
          <span className="font-semibold">{book.title}</span>{" "}
          <span className="text-muted">· {c.pages(book.startPage, last)}</span>
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={c.zoomOut}
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(1)))}
            className={`grid size-10 place-items-center rounded-lg border border-line hover:bg-violet/[0.08] ${FOCUS}`}
          >
            <MagnifyingGlassMinus size={18} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={c.zoomIn}
            onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(1)))}
            className={`grid size-10 place-items-center rounded-lg border border-line hover:bg-violet/[0.08] ${FOCUS}`}
          >
            <MagnifyingGlassPlus size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => (full ? window.history.back() : setFull(true))}
            className={`inline-flex min-h-10 items-center gap-1 rounded-lg border border-line px-2.5 text-xs font-semibold hover:bg-violet/[0.08] ${FOCUS}`}
          >
            {full ? <X size={14} aria-hidden /> : <ArrowsOut size={14} aria-hidden />} {full ? c.closeBook : c.expand}
          </button>
          <a
            href={`${book.url}#page=${book.startPage}`}
            target="_blank"
            rel="noopener"
            className={`inline-flex min-h-10 items-center gap-1 rounded-lg border border-line px-2.5 text-xs hover:bg-violet/[0.08] ${FOCUS}`}
          >
            {c.openBook} <ArrowSquareOut size={12} aria-hidden />
          </a>
        </div>
      </div>
      <div
        ref={box}
        className={`overflow-auto rounded-2xl border border-line bg-white/90 p-1 ${full ? "min-h-0 flex-1" : "h-[70vh] min-h-80 lg:h-[min(78vh,56rem)]"}`}
      >
        {failed ? (
          <div className="grid h-full place-items-center p-6 text-center text-sm text-slate-700">
            <div className="flex flex-col items-center gap-3">
              <p>{c.bookFailed}</p>
              <a
                href={`${book.url}#page=${book.startPage}`}
                target="_blank"
                rel="noopener"
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-purple-600 px-4 font-semibold text-white hover:bg-purple-700 ${FOCUS}`}
              >
                {c.openBook} <ArrowSquareOut size={14} aria-hidden />
              </a>
            </div>
          </div>
        ) : !doc || !width ? (
          <div role="status" className="mx-auto flex max-w-xs flex-col items-center gap-2 p-6 text-center text-sm text-slate-600">
            <p>{c.readingPages}</p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden>
              <div className="h-full w-1/3 animate-[kv-slide_1.2s_ease-in-out_infinite] rounded-full bg-purple-600 motion-reduce:animate-none" />
            </div>
            {loadedMb > 0.05 && <p className="text-xs tabular-nums">{loadedMb.toFixed(1)} MB</p>}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            {pages.map((n) => (
              <PdfPageView key={n} doc={doc} page={n} width={pageWidth} ratio={ratio} label={c.page(n)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PdfPageView({
  doc,
  page,
  width,
  ratio,
  label,
}: {
  doc: PdfDoc;
  page: number;
  width: number;
  ratio: number;
  label: string;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setVisible(true), { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !canvas.current) return;
    let task: { promise: Promise<void>; cancel(): void } | null = null;
    let alive = true;
    void doc.getPage(page).then((p) => {
      if (!alive || !canvas.current) return;
      const base = p.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = p.getViewport({ scale: (width / base.width) * dpr });
      const cv = canvas.current;
      cv.width = Math.floor(viewport.width);
      cv.height = Math.floor(viewport.height);
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      task = p.render({ canvasContext: ctx, viewport, canvas: cv });
      task.promise.catch(() => {});
    });
    return () => {
      alive = false;
      task?.cancel();
    };
  }, [visible, doc, page, width]);

  return (
    <div ref={holder} className="relative bg-white shadow-sm" style={{ width, height: Math.round(width * ratio) }}>
      <canvas ref={canvas} role="img" aria-label={label} className="h-full w-full" />
      <span className="absolute bottom-1 right-2 rounded bg-black/50 px-1.5 text-[11px] text-white">{label}</span>
    </div>
  );
}

type YtResult = { id: string; title: string; channel: string; thumb: string };

/** YouTube's search results for this lesson, played inside the app (privacy-enhanced embed). Hidden until the server has a YouTube key. */
function YouTubeSearch({ chapterId, medium }: { chapterId: string; medium: Medium }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const [state, setState] = useState<{ status: "loading" } | { status: "error" } | { status: "off" } | { status: "ready"; results: YtResult[] }>({ status: "loading" });
  const [playing, setPlaying] = useState<YtResult | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/youtube-search?chapter=${encodeURIComponent(chapterId)}&medium=${medium}`)
      .then(async (res) => {
        const body = (await res.json()) as { results?: YtResult[]; configured?: boolean };
        if (!alive) return;
        if (!res.ok) setState({ status: "error" });
        else setState(body.configured === false ? { status: "off" } : { status: "ready", results: body.results ?? [] });
      })
      .catch(() => alive && setState({ status: "error" }));
    return () => {
      alive = false;
    };
  }, [chapterId, medium]);

  if (state.status === "off" || state.status === "loading") return null;
  return (
    <section aria-label={c.ytTitle} className="flex flex-col gap-3 rounded-2xl border border-line bg-bg/30 p-3 sm:p-4">
      <div>
        <h3 className="flex items-center gap-2 font-semibold">
          <YoutubeLogo size={20} weight="fill" className="text-red-600" aria-hidden /> {c.ytTitle}
        </h3>
        <p className="mt-0.5 text-xs text-muted">{c.ytLead}</p>
      </div>
      {playing && (
        <div className="flex flex-col gap-2">
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe
              key={playing.id}
              src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full"
            />
          </div>
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium">{decodeEntities(playing.title)}</p>
            <button type="button" onClick={() => setPlaying(null)} className={`inline-flex min-h-10 shrink-0 items-center gap-1 rounded-lg border border-line px-2.5 text-xs hover:bg-violet/[0.08] ${FOCUS}`}>
              <X size={14} aria-hidden /> {c.ytClose}
            </button>
          </div>
        </div>
      )}
      {state.status === "error" ? (
        <p className="text-sm text-muted">{c.ytFailed}</p>
      ) : state.results.length === 0 ? (
        <p className="text-sm text-muted">{c.ytNone}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {state.results.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setPlaying(r)}
                aria-current={playing?.id === r.id || undefined}
                className={`flex w-full gap-3 rounded-xl p-1.5 text-left hover:bg-violet/[0.08] aria-[current]:bg-violet/[0.12] ${FOCUS}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail URL */}
                <img src={r.thumb} alt="" loading="lazy" className="aspect-video w-32 shrink-0 rounded-lg object-cover" />
                <span className="min-w-0">
                  <span className="line-clamp-2 text-sm font-medium">{decodeEntities(r.title)}</span>
                  <span className="mt-0.5 block truncate text-xs text-muted">{decodeEntities(r.channel)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** YouTube's API returns titles HTML-escaped ("Tom &amp; Jerry"). */
function decodeEntities(s: string): string {
  return s.replace(/&(amp|quot|#39|lt|gt);/g, (_, e: string) => ({ amp: "&", quot: '"', "#39": "'", lt: "<", gt: ">" })[e]!);
}
