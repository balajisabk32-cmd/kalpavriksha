"use client";

import { ArrowLeft, ShieldCheck } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { LangSelect } from "@/components/landing/lang-select";
import { useLocale } from "@/components/locale-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export const PRIVACY_COPY = {
  en: {
    home: "Kalpavriksha home",
    back: "Back",
    title: "Privacy notice for parents",
    lead: "Kalpavriksha is a free learning service for students, run by Kalpavriksha Seva Trust. Here is what we keep, why, and how you can ask for it to be removed.",
    sections: [
      {
        heading: "What we collect",
        body: "We only store a student's name, class, medium (English or Tamil), stream (for Classes 11–12), and the username and password issued by the trust's admins or teachers. We do not collect phone numbers, email addresses, or photos.",
      },
      {
        heading: "Who can see marks and progress",
        body: "A student's quiz scores, assignment marks, teacher comments, and lesson progress are visible only to that student, their teachers, and the trust's admins. No other student or member of the public can see them.",
      },
      {
        heading: "Videos and YouTube",
        body: "Lesson videos are embedded using YouTube's privacy-enhanced mode (youtube-nocookie.com), so YouTube does not set tracking cookies just from opening a lesson page.",
      },
      {
        heading: "How long we keep accounts",
        body: "When a student finishes Class 12 or leaves, their account is archived. Archived student accounts and their data are deleted after the retention period set by the trust.",
      },
      {
        heading: "Asking for deletion sooner (DPDP Act)",
        body: "Under India's Digital Personal Data Protection (DPDP) Act, a parent or guardian can ask for their child's account and marks to be deleted sooner at any time. Write to the trust office using the contact details below.",
      },
      {
        heading: "Contact the trust",
        body: "Kalpavriksha Seva Trust, 3 SV Nagarathinammal Colony, off Govindan Road, near Adi Kesava Perumal Temple, Chennai, Tamil Nadu 600 033.\nPhone: +91 97908 56066 or +91 63829 56455\nEmail: kalpavrikshasevatrust@gmail.com\nFor deletion requests, please give the student's name, class and username.",
      },
    ],
    signIn: "Sign in",
  },
  ta: {
    home: "கல்பவிருக்ஷா முகப்பு",
    back: "பின்செல்",
    title: "பெற்றோருக்கான தனியுரிமை அறிவிப்பு",
    lead: "கல்பவிருக்ஷா என்பது கல்பவிருக்ஷா சேவா அறக்கட்டளை நடத்தும் மாணவர்களுக்கான இலவசக் கற்றல் சேவை. நாங்கள் என்ன தகவல்களைச் சேமிக்கிறோம், ஏன், அவற்றை எவ்வாறு நீக்கக் கேட்கலாம் என்பதை இங்கே காணலாம்.",
    sections: [
      {
        heading: "நாங்கள் சேகரிக்கும் தகவல்கள்",
        body: "மாணவரின் பெயர், வகுப்பு, பயிற்று மொழி (தமிழ் அல்லது ஆங்கிலம்), பாடப்பிரிவு (11–12 வகுப்புகள்), மற்றும் அறக்கட்டளை நிர்வாகிகள் அல்லது ஆசிரியர்கள் வழங்கிய பயனர்பெயர் மற்றும் கடவுச்சொல் ஆகியவற்றை மட்டுமே சேமிக்கிறோம். தொலைபேசி எண்கள், மின்னஞ்சல் முகவரிகள் அல்லது புகைப்படங்கள் எதுவும் சேகரிக்கப்படுவதில்லை.",
      },
      {
        heading: "மதிப்பெண்களையும் முன்னேற்றத்தையும் யார் பார்க்கலாம்",
        body: "ஒரு மாணவரின் வினாடி வினா மதிப்பெண்கள், ஒப்படைப்பு மதிப்பெண்கள், ஆசிரியர் குறிப்புகள் மற்றும் பாட முன்னேற்றம் ஆகியவை அந்த மாணவர், அவரின் ஆசிரியர்கள் மற்றும் அறக்கட்டளை நிர்வாகிகளுக்கு மட்டுமே தெரியும். மற்ற மாணவர்களோ பொதுமக்களோ பார்க்க முடியாது.",
      },
      {
        heading: "காணொளிகளும் YouTube-ம்",
        body: "பாடக் காணொளிகள் YouTube-இன் தனியுரிமை மேம்படுத்தப்பட்ட முறையில் (youtube-nocookie.com) இணைக்கப்பட்டுள்ளன. அதனால் பாடப் பக்கத்தைத் திறப்பதால் மட்டும் YouTube கண்காணிப்பு குக்கீகளை அமைக்காது.",
      },
      {
        heading: "கணக்குகள் எவ்வளவு காலம் வைக்கப்படும்",
        body: "ஒரு மாணவர் 12-ஆம் வகுப்பு முடிக்கும்போது அல்லது பள்ளியிலிருந்து விலகும்போது, அவரின் கணக்கு காப்பகப்படுத்தப்படும் (archived). காப்பகப்படுத்தப்பட்ட மாணவர் கணக்குகளும் தரவுகளும் அறக்கட்டளை நிர்ணயித்த காலத்திற்குப் பிறகு நீக்கப்படும்.",
      },
      {
        heading: "முன்னதாகவே நீக்கக் கோருதல் (DPDP சட்டம்)",
        body: "இந்தியாவின் டிஜிட்டல் தனிநபர் தரவுப் பாதுகாப்புச் சட்டத்தின் (DPDP Act) கீழ், பெற்றோர் அல்லது பாதுகாவலர் எந்த நேரத்திலும் தங்கள் குழந்தையின் கணக்கையும் மதிப்பெண்களையும் முன்னதாகவே நீக்கக் கோரலாம். கீழே உள்ள தொடர்பு விவரங்கள் மூலம் அறக்கட்டளை அலுவலகத்தைத் தொடர்பு கொள்ளவும்.",
      },
      {
        heading: "அறக்கட்டளையைத் தொடர்பு கொள்ள",
        body: "கல்பவிருக்ஷா சேவா அறக்கட்டளை, 3 எஸ்.வி. நாகரத்தினம்மாள் காலனி, கோவிந்தன் சாலை அருகில், ஆதி கேசவ பெருமாள் கோவில் அருகில், சென்னை, தமிழ்நாடு 600 033.\nதொலைபேசி: +91 97908 56066 அல்லது +91 63829 56455\nமின்னஞ்சல்: kalpavrikshasevatrust@gmail.com\nநீக்கக் கோரிக்கைக்கு மாணவரின் பெயர், வகுப்பு மற்றும் பயனர் பெயரைக் குறிப்பிடுங்கள்.",
      },
    ],
    signIn: "உள்நுழை",
  },
} as const;

export function PrivacyView() {
  const { locale } = useLocale();
  const c = PRIVACY_COPY[locale];

  return (
    <div className="min-h-[100dvh] bg-bg text-text">
      <header className="border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            aria-label={c.home}
            className="flex min-h-11 items-center gap-2 rounded-lg font-headline text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            <BrandMark className="size-6 text-violet" />
            <span>Kalpavriksha</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LangSelect />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/"
          className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-lg text-sm text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          <ArrowLeft size={16} aria-hidden />
          {c.back}
        </Link>

        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet">
            <ShieldCheck size={24} weight="duotone" aria-hidden />
          </span>
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">{c.title}</h1>
            <p className="mt-2 leading-relaxed text-muted">{c.lead}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {c.sections.map((s) => (
            <section key={s.heading} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <h2 className="font-display text-lg font-semibold">{s.heading}</h2>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-muted">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center rounded-xl bg-purple-600 px-5 text-sm font-semibold text-white hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            {c.signIn}
          </Link>
        </div>
      </main>
    </div>
  );
}
