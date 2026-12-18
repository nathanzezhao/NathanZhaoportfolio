import { useEffect, useRef, useState } from 'react';
import './ExperienceStory.css';

const SECTIONS = [
  {
    label: 'Technical',
    roles: [
      {
        dates: 'Winter 2027',
        title: 'Incoming Full-Stack Engineering Intern',
        company: 'Chexy',
        bullets: [
          'Matched for Winter 2027 term; focusing on Full-Stack development within the Growth team.',
        ],
      },
      {
        
        dates: 'May 2026 — Aug 2026',
        title: 'Software Engineering Intern',
        company: 'Flock Social',
        bullets: [
          'Collaborated on front-end feature development by writing reusable components using TypeScript and React.js to improve the user interface and overall user experience, and pushed almost 10 new features to production based on consistent demand.',
          'Participated in team sprints and pair programming to optimize code and improve website durability in an agile work environment, while troubleshooting end-to-end in production.',
          'Co-managed an agile program consisting of two-week sprints and pairs to increase user onboarding traffic, and saw a 32% increase in web-to-app user traffic.',
        ],
      },
      {

        dates: 'Sep 2026 — Present',
        title: 'Software Developer',
        company: 'UW CUBE',
        bullets: [
          'Building and co-developing an internal assistant tool using React, TypeScript, Python, and FastAPI to streamline cross-team workflows within the UW CUBE executive team.',
          'Integrating LLM-based pipelines along with user-tested prototypes to optimize E2E processes.',
          'Collaborating with team members using Git branching strategies and unique agile workflows to ensure progress within allotted sprints.',
        ]
      }
    ],
  },




  {
    label: 'Leadership & volunteering',
    roles: [
      {
       
        dates: 'Sep 2026 — Present',
        title: 'Director of Internals',
        company: "University of Waterloo Chinese Students' Association",
        bullets: [
          'Optimizing and structuring the internal networks of UWCSA, totaling over 750 members and alumni.',
          'Managing and coordinating internal and external club term projects, utilizing four separate teams (Events, Marketing, Sponsorship, Finance) to execute large campus-scale events for students.',
          'Leading weekly recap meetings to rebase teams and roles, while analyzing information gathered from internal members to optimize internal structuring.',
          'Previously Events Executive (Jan 2026 — Apr 2026).',
        ],
      },
      {
        
        dates: 'Mar 2022 — Jul 2025',
        title: 'Cultural Exchange Volunteer',
        company: 'Acquaint',
        bullets: [
          'Facilitated weekly 1-on-1 virtual sessions with individuals from diverse geographic and cultural backgrounds to foster mutual understanding and global connection.',
          'Leveraged active listening and empathy to bridge cultural gaps and build community in a digital-first environment.',
        ],
      },
    ],
  },
];

function RoleItem({ role }) {
  const itemRef = useRef(null);
  const hasBullets = role.bullets.length > 0;
  // Hover reveals the bullets on desktop; on touch (and keyboard) the
  // whole row toggles them instead.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const item = itemRef.current;
    if (!item || !hasBullets) return;
    const panel = item.closest('.experience-tab');
    if (!panel) return;

    // Opening a row at the bottom grows past the card. Follow that growth
    // and slide the earlier roles up so the new bullets stay on screen.
    const keepInView = () => {
      const expanded = item.classList.contains('is-open') || item.matches(':hover');
      if (!expanded) return;
      const itemRect = item.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      const overflow = itemRect.bottom - panelRect.bottom + 22;
      if (overflow > 1) panel.scrollTop += overflow;
    };

    const observer = new ResizeObserver(keepInView);
    observer.observe(item);
    return () => observer.disconnect();
  }, [hasBullets]);
  const toggle = () => {
    if (hasBullets) setOpen(v => !v);
  };

  return (
    <li
      ref={itemRef}
      className={`experience-item${open ? ' is-open' : ''}`}
      tabIndex={hasBullets ? 0 : undefined}
      role={hasBullets ? 'button' : undefined}
      aria-expanded={hasBullets ? open : undefined}
      onClick={toggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <span className="experience-item__dot" aria-hidden="true" />
      <div className="experience-item__meta">
        <span className="experience-item__dates">{role.dates}</span>
        {hasBullets ? (
          <span className="experience-item__chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 9.5 12 15.5l6-6"
              />
            </svg>
          </span>
        ) : null}
      </div>
      <h3 className="experience-item__title">{role.title}</h3>
      <p className="experience-item__company">{role.company}</p>
      {hasBullets ? (
        <div className="experience-item__body">
          <div className="experience-item__clip">
            <ul className="experience-item__bullets">
              {role.bullets.map(line => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </li>
  );
}

export default function ExperienceStory({ closing, onDismiss }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDismiss]);

  return (
    <div
      className={`experience-story${closing ? ' is-out' : ''}`}
      onClick={onDismiss}
    >
      <article
        className="experience-tab"
        onClick={e => e.stopPropagation()}
      >
        {SECTIONS.map(section => (
          <section key={section.label} className="experience-section">
            <h2 className="experience-section__label">{section.label}</h2>
            <ol className="experience-list">
              {section.roles.map(role => (
                <RoleItem key={`${role.company}-${role.title}`} role={role} />
              ))}
            </ol>
          </section>
        ))}
      </article>
    </div>
  );
}
