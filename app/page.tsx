"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const WEDDING_DATE = new Date("2026-06-28T17:00:00");

type TimeLeft = {
  done: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const getTimeLeft = (): TimeLeft => {
  const now = new Date();
  const diff = WEDDING_DATE.getTime() - now.getTime();

  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { done: false, days, hours, minutes, seconds };
};

export default function Home() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showMain, setShowMain] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [introStarted, setIntroStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = useMemo(
    () =>
      WEDDING_DATE.toLocaleDateString("tr-TR", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    []
  );

  const heroMonth = useMemo(() => {
    const month = WEDDING_DATE.toLocaleDateString("tr-TR", {
      month: "long",
    });
    return month.toLocaleUpperCase("tr-TR");
  }, []);

  const heroWeekday = useMemo(() => {
    const weekday = WEDDING_DATE.toLocaleDateString("tr-TR", {
      weekday: "long",
    });
    return weekday.toLocaleUpperCase("tr-TR");
  }, []);

  const heroDay = useMemo(() => WEDDING_DATE.getDate().toString(), []);

  const handleEnter = async () => {
    if (introStarted) {
      return;
    }
    setIntroStarted(true);

    try {
      await videoRef.current?.play();
    } catch {
      // User can click again if needed.
    }

    if (audioRef.current) {
      try {
        audioRef.current.muted = false;
        setIsMuted(false);
        await audioRef.current.play();
      } catch {
        // Autoplay may be blocked until another user interaction.
      }
    }

    window.setTimeout(() => {
      setShowMain(true);
    }, 3000);
  };

  const toggleAudio = async () => {
    if (!audioRef.current) {
      return;
    }

    if (audioRef.current.muted) {
      audioRef.current.muted = false;
      setIsMuted(false);
      try {
        await audioRef.current.play();
      } catch {
        // Ignore play errors.
      }
      return;
    }

    audioRef.current.muted = true;
    setIsMuted(true);
  };

  return (
    <div className="relative min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <audio
        ref={audioRef}
        preload="auto"
        loop
        src="/elena_y_david-BF61jgoc.mp3"
        muted
      />

      {!showMain && (
        <div
          className="fixed inset-0 z-40 overflow-hidden"
          onClick={handleEnter}
          role="button"
          tabIndex={0}
          aria-label="Giriş videosu"
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              handleEnter();
            }
          }}
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            playsInline
            muted
            preload="auto"
            src="/WhatsApp Video 2026-02-03 at 00.04.24.mp4"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      {showMain && (
        <main className="wedding-shell relative z-10">
          <div className="pointer-events-none absolute inset-0 z-10">
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute left-0 top-[6%] h-[300px] w-auto object-contain object-left opacity-45 md:h-[460px] scale-x-[-1]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute left-0 top-[24%] h-[260px] w-auto object-contain object-left opacity-50 md:h-[420px] scale-x-[-1]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute left-0 top-[44%] h-[320px] w-auto object-contain object-left opacity-40 md:h-[500px] scale-x-[-1]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute left-0 top-[64%] h-[300px] w-auto object-contain object-left opacity-45 md:h-[460px] scale-x-[-1]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute left-0 top-[82%] h-[260px] w-auto object-contain object-left opacity-50 md:h-[400px] scale-x-[-1]"
            />

            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[2%] h-[280px] w-auto object-contain object-right opacity-50 md:h-[450px]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[18%] h-[350px] w-auto object-contain object-right opacity-40 md:h-[550px]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[38%] h-[260px] w-auto object-contain object-right opacity-45 md:h-[420px]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[55%] h-[320px] w-auto object-contain object-right opacity-35 md:h-[500px]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[75%] h-[280px] w-auto object-contain object-right opacity-50 md:h-[450px]"
            />
            <img
              src="/floral-border-J4FzR5M8.png"
              alt=""
              className="absolute right-0 top-[90%] h-[350px] w-auto object-contain object-right opacity-40 md:h-[550px]"
            />
          </div>

          <section className="relative min-h-screen overflow-hidden bg-[color:var(--background)]">
            <div className="hero-video absolute inset-0">
              <video
                className="h-full w-full object-cover"
                playsInline
                muted
                autoPlay
                loop
                preload="auto"
                src="/hero-video-1230-C27srnl9.mp4"
              />
            </div>
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
              <div className="max-w-sm md:max-w-md">
                <p className="font-script text-3xl md:text-4xl text-[color:var(--neutral-600)] text-shadow-soft">
                  Tarihi kaydedin
                </p>
                <h1 className="font-display mt-6 text-2xl md:text-3xl tracking-[0.2em] uppercase text-[color:var(--neutral-700)]">
                  Beyza & Cenk
                </h1>
                <p className="font-script mt-6 text-xl md:text-2xl text-[color:var(--neutral-500)] text-shadow-soft">
                  Evleniyoruz
                </p>
                <div className="mt-8 flex items-center justify-center gap-4 text-[color:var(--neutral-600)]">
                  <span className="font-display text-sm md:text-base tracking-[0.15em]">
                    {heroMonth}
                  </span>
                  <span className="text-[color:var(--neutral-300)]">|</span>
                  <span className="font-display text-xl md:text-2xl">
                    {heroDay}
                  </span>
                  <span className="text-[color:var(--neutral-300)]">|</span>
                  <span className="font-display text-sm md:text-base tracking-[0.15em]">
                    {heroWeekday}
                  </span>
                </div>
                <p className="mt-3 font-display text-base md:text-lg tracking-[0.35em] text-[color:var(--neutral-500)]">
                  {WEDDING_DATE.getFullYear()}
                </p>
                <a
                  href="#countdown"
                  className="mt-16 inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[color:var(--neutral-400)] transition-colors duration-300 hover:text-[color:var(--primary)]"
                >
                  Katılımı onayla
                  <span className="text-lg">⌄</span>
                </a>
              </div>
            </div>
          </section>

          <section id="countdown" className="section-padding bg-[color:var(--background)]">
            <div className="mx-auto max-w-4xl px-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[color:var(--primary)]">
                Geri sayım
              </p>
              <h2 className="font-script mt-4 text-4xl md:text-5xl text-[color:var(--neutral-700)]">
                Büyük gün için
              </h2>
              <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
                {[
                  { label: "Gün", value: timeLeft.days },
                  { label: "Saat", value: timeLeft.hours },
                  { label: "Dakika", value: timeLeft.minutes },
                  { label: "Saniye", value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="card-elegant shadow-soft w-full rounded-xl px-4 py-6">
                      <span className="block font-display text-3xl md:text-5xl tabular-nums text-[color:var(--neutral-700)]">
                        {timeLeft.done ? 0 : item.value}
                      </span>
                    </div>
                    <span className="mt-3 text-[9px] uppercase tracking-[0.2em] text-[color:var(--neutral-500)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              {timeLeft.done && (
                <p className="mt-8 text-sm text-[color:var(--neutral-500)]">
                  Evlenmiş bulunuyoruz. Hikayemize ortak olduğunuz için teşekkürler.
                </p>
              )}
            </div>
          </section>

          <section id="venue" className="section-padding bg-ivory">
            <div className="mx-auto max-w-4xl px-6">
              <div className="text-center">
                <h2 className="font-script text-5xl md:text-6xl text-[color:var(--neutral-700)]">
                  Mekan
                </h2>
                <p className="mt-3 text-sm tracking-wide text-[color:var(--neutral-500)]">
                  Sevgimizi kutlayacağımız yer
                </p>
              </div>
              <div className="card-elegant shadow-elegant mt-12 rounded-2xl p-8 text-center md:p-12">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--soft)] text-[color:var(--primary)]">
                  <span className="font-display text-xl">✦</span>
                </div>
                <h3 className="font-display text-2xl text-[color:var(--neutral-700)]">
                  Sunset Garden Estate
                </h3>
                <p className="mt-3 text-sm text-[color:var(--neutral-500)]">
                  124 Rose Lane, Napa, CA
                </p>
                <p className="mt-6 text-sm text-[color:var(--neutral-500)]">
                  16:30 - 02:30 arası
                </p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[color:var(--border)] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[color:var(--neutral-500)]">
                  {formattedDate}
                </div>
              </div>
            </div>
          </section>

          <section id="program" className="section-padding bg-ivory">
            <div className="mx-auto max-w-5xl px-6">
              <div className="text-center">
                <h2 className="font-script text-5xl md:text-6xl text-[color:var(--neutral-700)]">
                  Gün Programı
                </h2>
                <p className="mt-3 text-sm tracking-wide text-[color:var(--neutral-500)]">
                  Kutlamamız adım adım
                </p>
              </div>
              <div className="mt-12 grid gap-4 md:grid-cols-4">
                {[
                  { time: "16:30", title: "Karşılama", desc: "Misafir girişi" },
                  { time: "17:00", title: "Tören", desc: "Evet diyoruz" },
                  { time: "18:00", title: "Kokteyl", desc: "İkramlar" },
                  { time: "20:00", title: "Yemek", desc: "Kutlama sofrası" },
                  { time: "22:30", title: "İlk Dans", desc: "Bizim anımız" },
                  { time: "23:00", title: "Eğlence", desc: "Dans zamanı" },
                  { time: "02:30", title: "Final", desc: "Güle güle" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="card-elegant shadow-soft rounded-2xl px-5 py-6 text-center"
                  >
                    <div className="mx-auto w-fit rounded-full bg-[color:var(--primary)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[color:var(--primary-foreground)]">
                      {item.time}
                    </div>
                    <h3 className="font-display mt-4 text-lg text-[color:var(--neutral-700)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[color:var(--neutral-500)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <footer className="bg-[color:var(--primary)] py-16 text-center text-[color:var(--primary-foreground)]">
            <p className="font-script text-4xl">Beyza & Cenk</p>
            <p className="mt-3 text-sm tracking-wide">{formattedDate}</p>
            <p className="mt-6 text-xs tracking-[0.3em] text-white/80">
              Sevgiyle
            </p>
          </footer>
        </main>
      )}

      <button
        type="button"
        onClick={toggleAudio}
        className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--primary)] text-[color:var(--primary-foreground)] shadow-lg transition-colors duration-300 hover:bg-[color:var(--dusty-rose)]"
        aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>
    </div>
  );
}
