import React from 'react';
import { ATS_RESUME_THEMES } from '../../constants';
import './AtsChecklistPanel.scss';

function AtsChecklistPanel({ resume, onSelectTheme }) {
  const checks = [
    {
      label: 'Contact details complete',
      passed: Boolean(resume.personal.fullName && resume.personal.email),
    },
    {
      label: 'Professional summary included',
      passed: resume.summary.trim().length >= 40,
    },
    {
      label: 'Achievement bullets added',
      passed: resume.experience.some((exp) =>
        exp.bullets.some((b) => b.trim().length > 10)
      ),
    },
    {
      label: 'Plain-text ATS skills listed',
      passed: resume.skills.some((s) => s.items.trim().length > 5),
    },
    {
      label: 'Education section present',
      passed: resume.education.length > 0,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;

  return (
    <div className="ats-panel">
      <div className="ats-panel__block">
        <div className="ats-panel__head">
          <span className="eyebrow">ATS RESUME THEME</span>
        </div>
        <div className="ats-panel__themes">
          {ATS_RESUME_THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              className={`ats-panel__theme-btn ${
                resume.themeId === theme.id
                  ? 'ats-panel__theme-btn--active'
                  : ''
              }`}
              onClick={() => onSelectTheme(theme.id)}
            >
              <div className="ats-panel__theme-top">
                <strong>{theme.name}</strong>
                <span>{theme.tag}</span>
              </div>
              <p className="ats-panel__theme-desc">{theme.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="ats-panel__block">
        <div className="ats-panel__head">
          <span className="eyebrow">ATS READINESS CHECKLIST</span>
          <span className="ats-panel__score">
            {passedCount}/{checks.length} Passed
          </span>
        </div>
        <ul className="ats-panel__checks">
          {checks.map((check) => (
            <li
              key={check.label}
              className={`ats-panel__check ${
                check.passed ? 'ats-panel__check--passed' : ''
              }`}
            >
              <span aria-hidden="true">{check.passed ? '✓' : '○'}</span>
              <span>{check.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AtsChecklistPanel;
