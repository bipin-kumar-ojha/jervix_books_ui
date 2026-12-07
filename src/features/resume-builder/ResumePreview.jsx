import React from 'react';
import './ResumePreview.scss';

function ResumePreview({ resume }) {
  const { personal, summary, experience, skills, education, projects, themeId } =
    resume;

  const contactParts = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedinUrl,
    personal.portfolioUrl,
  ].filter(Boolean);

  const isEducationFirst = themeId === 'modern-graduate';
  const isSkillsFirst = themeId === 'tech-impact';

  const renderExperience = () =>
    experience.length > 0 && (
      <section className="ats-sheet__section">
        <h2 className="ats-sheet__heading">Professional Experience</h2>
        {experience.map((exp) => (
          <div key={exp.id} className="ats-sheet__entry">
            <div className="ats-sheet__entry-top">
              <strong className="ats-sheet__entry-title">
                {exp.role}
                {exp.company ? ` — ${exp.company}` : ''}
              </strong>
              <span className="ats-sheet__entry-date">
                {exp.startDate} &ndash; {exp.endDate}
              </span>
            </div>
            <ul className="ats-sheet__bullets">
              {exp.bullets
                .filter((line) => line.trim())
                .map((line, idx) => (
                  <li key={`${exp.id}-${idx}`} className="ats-sheet__bullet">
                    {line}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    );

  const renderSkills = () =>
    skills.length > 0 && (
      <section className="ats-sheet__section">
        <h2 className="ats-sheet__heading">Skills &amp; Core Competencies</h2>
        <div className="ats-sheet__skills">
          {skills.map((group) => (
            <p key={group.id} className="ats-sheet__skill-line">
              <strong>{group.category}:</strong> {group.items}
            </p>
          ))}
        </div>
      </section>
    );

  const renderEducation = () =>
    education.length > 0 && (
      <section className="ats-sheet__section">
        <h2 className="ats-sheet__heading">Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className="ats-sheet__entry">
            <div className="ats-sheet__entry-top">
              <strong className="ats-sheet__entry-title">{edu.degree}</strong>
              <span className="ats-sheet__entry-date">{edu.year}</span>
            </div>
            <p className="ats-sheet__entry-sub">
              {edu.institution}
              {edu.details ? ` · ${edu.details}` : ''}
            </p>
          </div>
        ))}
      </section>
    );

  const renderProjects = () =>
    projects.length > 0 && (
      <section className="ats-sheet__section">
        <h2 className="ats-sheet__heading">Projects</h2>
        {projects.map((proj) => (
          <div key={proj.id} className="ats-sheet__entry">
            <div className="ats-sheet__entry-top">
              <strong className="ats-sheet__entry-title">{proj.name}</strong>
              {proj.link && (
                <span className="ats-sheet__entry-date">{proj.link}</span>
              )}
            </div>
            <p className="ats-sheet__text">{proj.description}</p>
          </div>
        ))}
      </section>
    );

  return (
    <article
      className={`ats-sheet ats-sheet--${themeId}`}
      aria-label="Live ATS Resume Preview"
    >
      <header className="ats-sheet__header">
        <h1 className="ats-sheet__name">
          {personal.fullName || 'Your Full Name'}
        </h1>
        {personal.jobTitle && (
          <p className="ats-sheet__role">{personal.jobTitle}</p>
        )}
        {contactParts.length > 0 && (
          <p className="ats-sheet__contact">{contactParts.join('  |  ')}</p>
        )}
      </header>

      {summary && (
        <section className="ats-sheet__section">
          <h2 className="ats-sheet__heading">Professional Summary</h2>
          <p className="ats-sheet__text">{summary}</p>
        </section>
      )}

      {isEducationFirst ? (
        <>
          {renderEducation()}
          {renderSkills()}
          {renderExperience()}
          {renderProjects()}
        </>
      ) : isSkillsFirst ? (
        <>
          {renderSkills()}
          {renderExperience()}
          {renderProjects()}
          {renderEducation()}
        </>
      ) : (
        <>
          {renderExperience()}
          {renderSkills()}
          {renderEducation()}
          {renderProjects()}
        </>
      )}
    </article>
  );
}

export default ResumePreview;
