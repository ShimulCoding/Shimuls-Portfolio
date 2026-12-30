import React from 'react';
import SignalDemo from './SignalDemo';
import photo from './assets/shimul-profile.jpg';
import { person, intro, teaching, research, projects, background } from './content';

const Out = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top wrap">
        <a className="top-name" href="#main">{person.name}</a>
        <nav aria-label="Sections">
          <a href="#teaching">Teaching</a>
          <a href="#research">Research</a>
          <a href="#projects">Projects</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <h1 className="wrap">
            {intro.question.map((line) => <span key={line}>{line} </span>)}
          </h1>
          <SignalDemo />
          <div className="wrap about">
            <img src={photo} width="720" height="743" alt="Shimul Chowdhury" />
            <div className="about-text">
              {intro.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <dl className="facts">
              {intro.facts.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <div className="lanes">
          <section id="teaching" className="lane lane-blue">
            <h2>Teaching</h2>
            <p className="lead">{teaching.approach}</p>
            {teaching.experience.map((e) => (
              <div className="job" key={e.title}>
                <h3>{e.title}</h3>
                <p className="when">{e.when}</p>
                <p>{e.text}</p>
              </div>
            ))}
            <h3>{teaching.coursesNote}</h3>
            <ul className="courses">
              {teaching.courses.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <h3>{teaching.slidesNote}</h3>
            <ul className="links">
              {teaching.slides.map((s) => <li key={s.href}><Out href={s.href}>{s.label}</Out></li>)}
            </ul>
          </section>

          <section id="research" className="lane lane-red">
            <h2>Research</h2>
            <p className="lead">{research.thesisTitle}</p>
            <p className="when">{research.supervisor}</p>
            <p>{research.why}</p>
            <p>{research.plan}</p>
            <div className="progress">
              <div>
                <h3>Done</h3>
                <ul>{research.done.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
              <div>
                <h3>Next</h3>
                <ul>{research.next.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            </div>
            <div className="paper">
              <h3>{research.paper.title}</h3>
              <p className="when">{research.paper.authors}</p>
              <p>{research.paper.finding}</p>
              <p className="when">{research.paper.venue}</p>
            </div>
          </section>
        </div>

        <section id="projects" className="wrap projects">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article key={p.title}>
              <div>
                <h3>{p.title}</h3>
                <p className="when">{p.team}</p>
              </div>
              <div>
                <p>{p.what}</p>
                <p className="part"><strong>My part.</strong> {p.part}</p>
                <ul className="links">
                  {p.links.map((l) => <li key={l.href}><Out href={l.href}>{l.label}</Out></li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section id="background" className="wrap background">
          <h2>Background</h2>
          {background.map((group) => (
            <div className="group" key={group.heading}>
              <h3>{group.heading}</h3>
              <dl>
                {group.rows.map(([when, title, text]) => (
                  <div key={when + title}>
                    <dt>{when}</dt>
                    <dd><span>{title}</span>{text && <p>{text}</p>}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Write to me about teaching, research or a project.</h2>
          <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
          <ul className="links">
            {person.links.map((l) => <li key={l.href}><Out href={l.href}>{l.label}</Out></li>)}
          </ul>
        </div>
      </footer>
    </>
  );
}
