import { achievements, education, experience } from '../../data/projects'
import { site } from '../../data/site'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-y">
      <div className="shell">
        <h2 id="experience-heading">Experience</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            {experience.map((entry) => (
              <article key={entry.company} className="card">
                <h3 className="text-2xl">{entry.role}</h3>
                <p className="mt-1 font-semibold text-[var(--color-signal)]">
                  {entry.company}
                  {entry.period ? `, ${entry.period}` : ''}
                </p>
                {entry.bullets.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <div className="self-start bg-[#c6f432] p-7">
            <h3 className="text-2xl">{education.degree}</h3>
            <p className="mt-2">{education.school}, {education.year}</p>
            <a href={site.resume} className="btn mt-5">Download resume</a>
          </div>
        </div>
        <h3 className="mt-14 text-3xl">Achievements</h3>
        <ul className="m-0 mt-6 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <li key={item.title} className="border-t-2 border-[var(--color-ink)] pt-4">
              <h4 className="display m-0 text-lg font-bold">{item.title}</h4>
              <p className="mt-2 text-[var(--color-mute)]">
                {item.context}
                {item.detail ? `. ${item.detail}` : ''}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
