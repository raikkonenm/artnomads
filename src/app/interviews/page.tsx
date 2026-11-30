import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { INTERVIEWS } from "@/lib/interviews";
import s from "./interview.module.css";

export const metadata: Metadata = {
  title: "Interviews",
  alternates: { canonical: "/interviews" },
  description: "Conversations with artists on the ideas, materials and decisions behind their work. Interviews by Art Curatorial Nomads.",
};

export default function InterviewPage() {
  const dialogueCount = INTERVIEWS.filter(item => item.kind === "dialogue").length;
  const interviewCount = INTERVIEWS.length - dialogueCount;
  return (
    <div className={s.index}>
      <div className={s.container}>
        <header className={s.indexHeader}>
          <h1>INTERVIEWS</h1>
          <p>Conversations with artists.<br />A closer look at the work.</p>
        </header>

        <section aria-label="Artist interviews" className={s.archive}>
          <div className={s.archiveLabel}>
            <p>Artist conversations</p>
            <span>{String(interviewCount).padStart(2, "0")} interviews{dialogueCount > 0 && ` / ${String(dialogueCount).padStart(2, "0")} ${dialogueCount === 1 ? "dialogue" : "dialogues"}`}</span>
          </div>
          <div className={s.cardGrid}>
            {[...INTERVIEWS].reverse().map(interview => (
              <article className={s.card} key={interview.slug}>
                <Link className={s.cardLink} href={`/interviews/${interview.slug}`}>
                  <div className={s.cardImage}>
                    <Image src={interview.image.src} alt={interview.image.alt} width={interview.image.width} height={interview.image.height} priority />
                  </div>
                  <div className={s.cardMeta}>
                    <span>{interview.artist}</span>
                  </div>
                  {interview.kind === "dialogue" && <p className={s.cardDate}>Dialogue · Daily Lazy × ACN</p>}
                  <h2>{interview.title}</h2>
                  <p className={s.cardExcerpt}>{interview.excerpt}</p>
                  <p className={s.cardDate}><time dateTime={interview.dateTime}>{interview.date}</time></p>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
