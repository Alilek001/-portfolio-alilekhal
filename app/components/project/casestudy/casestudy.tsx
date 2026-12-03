"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "../../i18n";
import styles from "./casestudy.module.scss";
import { CaseStudyContent, pulsefitPro } from "./pulsefitpro";

// Proyectos que tienen caso de estudio completo (el resto usa la página sencilla).
const CASE_STUDIES: Record<string, typeof pulsefitPro> = {
  "pulsefit-pro": pulsefitPro,
};

export const hasCaseStudy = (id: string) => id in CASE_STUDIES;

/** Aparece suavemente al entrar en pantalla (una vez). Respeta "reducir movimiento" vía CSS. */
const Reveal = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Section = ({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) => (
  <section className={styles.section} aria-labelledby={`${id}-title`}>
    <div className={styles.section__label}>{label}</div>
    <Reveal className={styles.section__body}>
      <h2 id={`${id}-title`} className={styles.section__title}>{title}</h2>
      {children}
    </Reveal>
  </section>
);

const Links = ({ c, center }: { c: CaseStudyContent; center?: boolean }) => (
  <div className={`${styles.links} ${center ? styles.links__center : ""}`}>
    <a className={styles.btn__primary} href={c.links.demo} target="_blank" rel="noopener">
      {c.ui.demo} <span aria-hidden="true">↗</span>
    </a>
    <a className={styles.btn__ghost} href={c.links.code} target="_blank" rel="noopener">
      {c.ui.code} <span aria-hidden="true">↗</span>
    </a>
  </div>
);

export const CaseStudy = ({ id, title }: { id: string; title: string }) => {
  const { lang } = useLang();
  const c = CASE_STUDIES[id][lang];
  const s = c.sections;

  return (
    <main className={styles.case}>
      <div className={styles.noise}></div>
      <div className={styles.inner}>

      {/* Portada */}
      <header className={styles.hero}>
        <h1 className={styles.hero__title}>{title}</h1>
        <p className={styles.hero__lead}>{c.lead}</p>
        <dl className={styles.facts}>
          {c.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <Links c={c} />
        <p className={styles.hero__note}>{c.links.demoNote}</p>
      </header>

      <Reveal className={styles.shot__hero}>
        <img src="/images/pulsefit-pro/today.webp" alt={c.heroAlt} width={1600} height={1000} />
      </Reveal>

      <Section id="problem" label={s.problem.label} title={s.problem.title}>
        {s.problem.text.map((p, i) => <p key={i} className={styles.p}>{p}</p>)}
        <ul className={styles.questions}>
          {s.problem.questions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </Section>

      <Section id="idea" label={s.idea.label} title={s.idea.title}>
        <p className={styles.p}>{s.idea.text}</p>
        <ol className={styles.rules}>
          {s.idea.rules.map((r) => (
            <li key={r.name}>
              <strong>{r.name}</strong>
              <span>{r.rule}</span>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{s.idea.note}</p>
      </Section>

      <section className={styles.features} aria-labelledby="features-title">
        <div className={styles.section}>
          <div className={styles.section__label}>{s.features.label}</div>
          <div className={styles.section__body}>
            <h2 id="features-title" className={styles.section__title}>{s.features.title}</h2>
          </div>
        </div>
        {s.features.items.map((f, i) => (
          <Reveal key={f.title} className={`${styles.feature} ${i % 2 ? styles.feature__flip : ""}`}>
            <div className={styles.feature__text}>
              <h3>{f.title}</h3>
              <p className={styles.feature__intro}>{f.text}</p>
              <ul>
                {f.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <figure className={styles.feature__shot}>
              <a href={f.image} target="_blank" rel="noopener" aria-label={f.alt}>
                <img src={f.image} alt={f.alt} loading="lazy" width={1600} height={1000} />
              </a>
            </figure>
          </Reveal>
        ))}
      </section>

      <Section id="arch" label={s.architecture.label} title={s.architecture.title}>
        <p className={styles.p}>{s.architecture.text}</p>
        <ol className={styles.flow} aria-label={s.architecture.title}>
          {s.architecture.flow.map((n) => (
            <li key={n.name}>
              <strong>{n.name}</strong>
              <span>{n.detail}</span>
            </li>
          ))}
        </ol>
        <dl className={styles.stack}>
          {s.architecture.stack.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="decisions" label={s.decisions.label} title={s.decisions.title}>
        <div className={styles.decisions}>
          {s.decisions.items.map((d) => (
            <div key={d.decision}>
              <h3>{d.decision}</h3>
              <p>{d.why}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="security" label={s.security.label} title={s.security.title}>
        <ul className={styles.checklist}>
          {s.security.items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      </Section>

      <Section id="quality" label={s.quality.label} title={s.quality.title}>
        <dl className={styles.stats}>
          {s.quality.stats.map((st) => (
            <div key={st.label}>
              <dt>{st.label}</dt>
              <dd>{st.value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.p}>{s.quality.text}</p>
      </Section>

      <Section id="learned" label={s.learned.label} title={s.learned.title}>
        <ul className={styles.list}>
          {s.learned.items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      </Section>

      <Section id="next" label={s.next.label} title={s.next.title}>
        <ul className={styles.list}>
          {s.next.items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      </Section>

      <Reveal className={styles.cta}>
        <h2>{s.cta.title}</h2>
        <p>{s.cta.text}</p>
        <figure className={styles.cta__shot}>
          <img src="/images/pulsefit-pro/login.webp" alt="" loading="lazy" width={1600} height={1000} />
        </figure>
        <Links c={c} center />
      </Reveal>
      </div>
    </main>
  );
};
