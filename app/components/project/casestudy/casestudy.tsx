"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "../../i18n";
import type { Lang } from "../../i18n";
import styles from "./casestudy.module.scss";
import type { CaseStudyContent } from "./types";
import { pulsefitPro } from "./pulsefitpro";
import { proreformas } from "./proreformas";
import { hotelApi } from "./hotelapi";
import { merienda } from "./merienda";

// Proyectos con caso de estudio. Para añadir uno: crea su archivo de contenido
// (copia uno de los existentes) y regístralo aquí con el id de projectData.tsx.
const CASE_STUDIES: Record<string, Record<Lang, CaseStudyContent>> = {
  "pulsefit-pro": pulsefitPro,
  proreformas: proreformas,
  "hotel-api": hotelApi,
  merienda: merienda,
};

export const hasCaseStudy = (id: string) => id in CASE_STUDIES;

/** Aparece suavemente al entrar en pantalla (una vez). */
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
    {c.links.demo && (
      <a className={styles.btn__primary} href={c.links.demo} target="_blank" rel="noopener">
        {c.ui.demo} <span aria-hidden="true">↗</span>
      </a>
    )}
    <a className={c.links.demo ? styles.btn__ghost : styles.btn__primary} href={c.links.code} target="_blank" rel="noopener">
      {c.ui.code} <span aria-hidden="true">↗</span>
    </a>
  </div>
);

const Bullets = ({ items, className }: { items: string[]; className: string }) => (
  <ul className={className}>
    {items.map((it) => <li key={it}>{it}</li>)}
  </ul>
);

export const CaseStudy = ({ id, title }: { id: string; title: string }) => {
  const { lang } = useLang();
  const c = CASE_STUDIES[id][lang];
  const s = c.sections;
  const accent = { "--accent": c.hero.accent } as React.CSSProperties;

  return (
    <main className={styles.case} style={accent}>
      <div className={styles.noise}></div>
      <div className={styles.inner}>
        {/* Portada */}
        <header className={styles.hero}>
          <h1 className={`${styles.hero__title} ${title.length > 14 ? styles.hero__title__long : ""}`}>
            {/* Permite partir nombres pegados (ProReformas|Valencia) en el móvil */}
            {title.replace(/([a-z])([A-Z])/g, "$1\u200B$2")}
          </h1>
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
          {c.links.demoNote && <p className={styles.hero__note}>{c.links.demoNote}</p>}
        </header>

        <Reveal className={styles.shot__hero}>
          <img src={c.hero.image} alt={c.hero.alt} width={1600} height={1000} />
        </Reveal>

        {s.problem && (
          <Section id="problem" label={s.problem.label} title={s.problem.title}>
            {s.problem.text.map((p, i) => <p key={i} className={styles.p}>{p}</p>)}
            {s.problem.questions && <Bullets items={s.problem.questions} className={styles.questions} />}
          </Section>
        )}

        {s.idea && (
          <Section id="idea" label={s.idea.label} title={s.idea.title}>
            <p className={styles.p}>{s.idea.text}</p>
            {s.idea.rules && (
              <ol className={styles.rules}>
                {s.idea.rules.map((r) => (
                  <li key={r.name}>
                    <strong>{r.name}</strong>
                    <span>{r.rule}</span>
                  </li>
                ))}
              </ol>
            )}
            {s.idea.note && <p className={styles.note}>{s.idea.note}</p>}
          </Section>
        )}

        {s.role && (
          <Section id="role" label={s.role.label} title={s.role.title}>
            <p className={styles.p}>{s.role.text}</p>
            <Bullets items={s.role.items} className={styles.checklist} />
          </Section>
        )}

        <section className={styles.features} aria-labelledby="features-title">
          <div className={styles.section}>
            <div className={styles.section__label}>{s.features.label}</div>
            <div className={styles.section__body}>
              <h2 id="features-title" className={styles.section__title}>{s.features.title}</h2>
            </div>
          </div>
          {s.features.items.map((f, i) =>
            f.image ? (
              <Reveal key={f.title} className={`${styles.feature} ${i % 2 ? styles.feature__flip : ""}`}>
                <div className={styles.feature__text}>
                  <h3>{f.title}</h3>
                  <p className={styles.feature__intro}>{f.text}</p>
                  <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
                <figure className={styles.feature__shot}>
                  <a href={f.image} target="_blank" rel="noopener" aria-label={f.alt}>
                    <img src={f.image} alt={f.alt ?? ""} loading="lazy" width={1600} height={1000} />
                  </a>
                </figure>
              </Reveal>
            ) : (
              <Reveal key={f.title} className={`${styles.feature} ${styles.feature__textonly}`}>
                <div className={styles.feature__text}>
                  <h3>{f.title}</h3>
                  <p className={styles.feature__intro}>{f.text}</p>
                </div>
                <div className={styles.feature__text}>
                  <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </Reveal>
            )
          )}
        </section>

        <Section id="arch" label={s.architecture.label} title={s.architecture.title}>
          <p className={styles.p}>{s.architecture.text}</p>
          {s.architecture.flow && (
            <ol className={styles.flow} aria-label={s.architecture.title}>
              {s.architecture.flow.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}</strong>
                  <span>{n.detail}</span>
                </li>
              ))}
            </ol>
          )}
          <dl className={styles.stack}>
            {s.architecture.stack.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
          {s.architecture.example && (
            <figure className={styles.code}>
              <figcaption>{s.architecture.example.title}</figcaption>
              <pre><code>{s.architecture.example.code}</code></pre>
            </figure>
          )}
        </Section>

        {s.decisions && (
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
        )}

        {s.security && (
          <Section id="security" label={s.security.label} title={s.security.title}>
            <Bullets items={s.security.items} className={styles.checklist} />
          </Section>
        )}

        {s.quality && (
          <Section id="quality" label={s.quality.label} title={s.quality.title}>
            {s.quality.stats && (
              <dl className={styles.stats}>
                {s.quality.stats.map((st) => (
                  <div key={st.label}>
                    <dt>{st.label}</dt>
                    <dd>{st.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className={styles.p}>{s.quality.text}</p>
          </Section>
        )}

        <Section id="learned" label={s.learned.label} title={s.learned.title}>
          <Bullets items={s.learned.items} className={styles.list} />
        </Section>

        {s.next && (
          <Section id="next" label={s.next.label} title={s.next.title}>
            <Bullets items={s.next.items} className={styles.list} />
          </Section>
        )}

        <Reveal className={styles.cta}>
          <h2>{s.cta.title}</h2>
          <p>{s.cta.text}</p>
          {s.cta.image && (
            <figure className={styles.cta__shot}>
              <img src={s.cta.image} alt="" loading="lazy" width={1600} height={1000} />
            </figure>
          )}
          <Links c={c} center />
        </Reveal>
      </div>
    </main>
  );
};
