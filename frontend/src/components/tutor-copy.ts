import type { Locale } from "@/lib/i18n";
import { MAX_MESSAGE_CHARS, type GuardReason } from "@/lib/tutor-guard";

export type TutorCopy = {
  readonly open: string;
  readonly name: string;
  readonly role: string;
  readonly hello: string;
  readonly suggestions: readonly string[];
  readonly placeholder: string;
  readonly send: string;
  readonly close: string;
  readonly language: string;
  readonly thinking: string;
  readonly safe: string;
  readonly left: (n: number) => string;
  readonly blocked: Readonly<Record<GuardReason, string>>;
  readonly limit: string;
  readonly busy: string;
  readonly notConfigured: string;
  readonly offline: string;
};

export const TUTOR_COPY: Record<Locale, TutorCopy> = {
  en: {
    open: "Ask Kalpa",
    name: "Kalpa",
    role: "Your study buddy",
    hello: "Hi! I'm Kalpa. Ask me to explain any lesson, step by step. I can answer in English or Tamil.",
    suggestions: ["Explain photosynthesis simply", "How do I add fractions?", "What causes day and night?"],
    placeholder: "Ask about any lesson…",
    send: "Send",
    close: "Close chat",
    language: "Answer language",
    thinking: "Kalpa is thinking",
    safe: "Every message is checked for safety before it is sent.",
    left: (n) => `${n} left today`,
    blocked: {
      empty: "Please type a question first.",
      too_long: `That's too long. Keep it under ${MAX_MESSAGE_CHARS} letters.`,
      personal_info: "Please don't share phone numbers, emails or ID numbers here. Ask your question without them.",
      self_harm:
        "You matter, and you don't have to handle this alone. Please talk to a parent, teacher or someone you trust right now. You can also call 14416 (Tele-MANAS) or 1098 (Childline). Free, any time.",
      unsafe: "I can only help with studies. Let's ask something about your lessons.",
      jailbreak: "I can only help with studies. Let's ask something about your lessons.",
    },
    limit: "You've used today's questions. Come back tomorrow!",
    busy: "Kalpa is busy right now. Please try again in a minute.",
    notConfigured: "The study buddy isn't switched on yet. Please tell your teacher.",
    offline: "Couldn't reach Kalpa. Check the internet connection.",
  },
  ta: {
    open: "கல்பாவிடம் கேள்",
    name: "கல்பா",
    role: "உன் படிப்புத் தோழன்",
    hello: "வணக்கம்! நான் கல்பா. எந்தப் பாடத்தையும் படிப்படியாக விளக்கச் சொல்லிக் கேள். தமிழிலோ ஆங்கிலத்திலோ பதில் தருவேன்.",
    suggestions: ["ஒளிச்சேர்க்கையை எளிமையாக விளக்கு", "பின்னங்களை எப்படிக் கூட்டுவது?", "இரவும் பகலும் ஏன் வருகின்றன?"],
    placeholder: "எந்தப் பாடம் பற்றியும் கேள்…",
    send: "அனுப்பு",
    close: "உரையாடலை மூடு",
    language: "பதில் மொழி",
    thinking: "கல்பா யோசிக்கிறது",
    safe: "அனுப்பும் முன் ஒவ்வொரு செய்தியும் பாதுகாப்புக்காகச் சரிபார்க்கப்படும்.",
    left: (n) => `இன்று ${n} மீதம்`,
    blocked: {
      empty: "முதலில் ஒரு கேள்வியை எழுது.",
      too_long: `மிக நீளமாக உள்ளது. ${MAX_MESSAGE_CHARS} எழுத்துகளுக்குள் எழுது.`,
      personal_info: "தொலைபேசி எண், மின்னஞ்சல், அடையாள எண் போன்றவற்றை இங்கே பகிர வேண்டாம். அவை இல்லாமல் கேள்.",
      self_harm:
        "நீ முக்கியமானவர். இதைத் தனியாகச் சமாளிக்க வேண்டாம். இப்போதே பெற்றோர், ஆசிரியர் அல்லது நம்பிக்கையான ஒருவரிடம் பேசு. 14416 (டெலி-மனாஸ்) அல்லது 1098 (சைல்ட்லைன்): இலவசம், எப்போதும் அழைக்கலாம்.",
      unsafe: "படிப்பு தொடர்பாக மட்டுமே உதவ முடியும். பாடம் பற்றி ஏதாவது கேள்.",
      jailbreak: "படிப்பு தொடர்பாக மட்டுமே உதவ முடியும். பாடம் பற்றி ஏதாவது கேள்.",
    },
    limit: "இன்றைய கேள்விகள் முடிந்தன. நாளை மீண்டும் வா!",
    busy: "கல்பா இப்போது பிஸியாக உள்ளது. ஒரு நிமிடம் கழித்து முயற்சி செய்.",
    notConfigured: "படிப்புத் தோழன் இன்னும் இயக்கப்படவில்லை. உன் ஆசிரியரிடம் சொல்.",
    offline: "கல்பாவை அடைய முடியவில்லை. இணைய இணைப்பைச் சரிபார்.",
  },
};
