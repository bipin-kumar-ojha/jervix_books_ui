import React, { useState } from 'react';
import './ResumeEditorForm.scss';

const EDITOR_TABS = [
  { id: 'personal', label: 'Personal' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
];

function ResumeEditorForm({ resume, onUpdate }) {
  const [activeTab, setActiveTab] = useState('personal');

  const updatePersonal = (field, value) => {
    onUpdate((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const updateArrayItem = (key, id, field, value) => {
    onUpdate((prev) => ({
      ...prev,
      [key]: prev[key].map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeArrayItem = (key, id) => {
    onUpdate((prev) => ({
      ...prev,
      [key]: prev[key].filter((item) => item.id !== id),
    }));
  };

  const addExperience = () => {
    onUpdate((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          role: 'Role Title',
          company: 'Company Name',
          location: 'City',
          startDate: 'Jan 2025',
          endDate: 'Present',
          bullets: ['Delivered measurable impact by improving key workflow metrics.'],
        },
      ],
    }));
  };

  const addSkillGroup = () => {
    onUpdate((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `skill-${Date.now()}`,
          category: 'Additional Skills',
          items: 'Communication, Documentation, Problem Solving',
        },
      ],
    }));
  };

  const addEducation = () => {
    onUpdate((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          degree: 'Degree / Certification',
          institution: 'Institution Name',
          year: '2024',
          details: '',
        },
      ],
    }));
  };

  const addProject = () => {
    onUpdate((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: 'Project Name',
          link: '',
          description: 'Describe what you built and the outcome achieved.',
        },
      ],
    }));
  };

  return (
    <div className="resume-editor">
      <div
        className="resume-editor__tabs"
        role="tablist"
        aria-label="Resume sections"
      >
        {EDITOR_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`resume-editor__tab ${
              activeTab === tab.id ? 'resume-editor__tab--active' : ''
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="resume-editor__body">
        {activeTab === 'personal' && (
          <div className="resume-editor__grid">
            <div className="resume-editor__field resume-editor__field--full">
              <label className="resume-editor__label" htmlFor="res-fullname">
                Full Name
              </label>
              <input
                id="res-fullname"
                className="resume-editor__input"
                value={resume.personal.fullName}
                onChange={(e) => updatePersonal('fullName', e.target.value)}
              />
            </div>

            <div className="resume-editor__field resume-editor__field--full">
              <label className="resume-editor__label" htmlFor="res-jobtitle">
                Target Role / Headline
              </label>
              <input
                id="res-jobtitle"
                className="resume-editor__input"
                value={resume.personal.jobTitle}
                onChange={(e) => updatePersonal('jobTitle', e.target.value)}
              />
            </div>

            <div className="resume-editor__field">
              <label className="resume-editor__label" htmlFor="res-email">
                Email
              </label>
              <input
                id="res-email"
                type="email"
                className="resume-editor__input"
                value={resume.personal.email}
                onChange={(e) => updatePersonal('email', e.target.value)}
              />
            </div>

            <div className="resume-editor__field">
              <label className="resume-editor__label" htmlFor="res-phone">
                Phone
              </label>
              <input
                id="res-phone"
                className="resume-editor__input"
                value={resume.personal.phone}
                onChange={(e) => updatePersonal('phone', e.target.value)}
              />
            </div>

            <div className="resume-editor__field">
              <label className="resume-editor__label" htmlFor="res-location">
                Location
              </label>
              <input
                id="res-location"
                className="resume-editor__input"
                value={resume.personal.location}
                onChange={(e) => updatePersonal('location', e.target.value)}
              />
            </div>

            <div className="resume-editor__field">
              <label className="resume-editor__label" htmlFor="res-linkedin">
                LinkedIn URL
              </label>
              <input
                id="res-linkedin"
                className="resume-editor__input"
                value={resume.personal.linkedinUrl}
                onChange={(e) => updatePersonal('linkedinUrl', e.target.value)}
              />
            </div>

            <div className="resume-editor__field resume-editor__field--full">
              <label className="resume-editor__label" htmlFor="res-portfolio">
                Portfolio / GitHub URL
              </label>
              <input
                id="res-portfolio"
                className="resume-editor__input"
                value={resume.personal.portfolioUrl}
                onChange={(e) => updatePersonal('portfolioUrl', e.target.value)}
              />
            </div>
          </div>
        )}

        {activeTab === 'summary' && (
          <div className="resume-editor__stack">
            <div className="resume-editor__tip">
              <strong>Book Tip:</strong> Summarize your target role, years of
              experience or core strengths, and one concrete achievement in 3&ndash;4
              lines.
            </div>
            <div className="resume-editor__field">
              <label className="resume-editor__label" htmlFor="res-summary">
                Professional Summary
              </label>
              <textarea
                id="res-summary"
                rows={5}
                className="resume-editor__textarea"
                value={resume.summary}
                onChange={(e) =>
                  onUpdate((prev) => ({ ...prev, summary: e.target.value }))
                }
              />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="resume-editor__stack">
            <div className="resume-editor__tip">
              <strong>ATS Achievement Tip:</strong> Write each bullet on a new
              line using Action Verb + Task + Measurable Result.
            </div>

            {resume.experience.map((exp, idx) => (
              <div key={exp.id} className="resume-editor__card">
                <div className="resume-editor__card-head">
                  <strong>Experience #{idx + 1}</strong>
                  <button
                    type="button"
                    className="resume-editor__remove-btn"
                    onClick={() => removeArrayItem('experience', exp.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="resume-editor__grid">
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Job Title</label>
                    <input
                      className="resume-editor__input"
                      value={exp.role}
                      onChange={(e) =>
                        updateArrayItem('experience', exp.id, 'role', e.target.value)
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Company</label>
                    <input
                      className="resume-editor__input"
                      value={exp.company}
                      onChange={(e) =>
                        updateArrayItem(
                          'experience',
                          exp.id,
                          'company',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Start Date</label>
                    <input
                      className="resume-editor__input"
                      value={exp.startDate}
                      onChange={(e) =>
                        updateArrayItem(
                          'experience',
                          exp.id,
                          'startDate',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">End Date</label>
                    <input
                      className="resume-editor__input"
                      value={exp.endDate}
                      onChange={(e) =>
                        updateArrayItem(
                          'experience',
                          exp.id,
                          'endDate',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field resume-editor__field--full">
                    <label className="resume-editor__label">
                      Achievement Bullets (one per line)
                    </label>
                    <textarea
                      rows={4}
                      className="resume-editor__textarea"
                      value={exp.bullets.join('\n')}
                      onChange={(e) =>
                        updateArrayItem(
                          'experience',
                          exp.id,
                          'bullets',
                          e.target.value.split('\n')
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={addExperience}
            >
              + Add Work Experience
            </button>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="resume-editor__stack">
            <div className="resume-editor__tip">
              <strong>ATS Keyword Tip:</strong> Use plain comma-separated skills
              with exact keywords from your target job descriptions.
            </div>

            {resume.skills.map((group) => (
              <div key={group.id} className="resume-editor__card">
                <div className="resume-editor__card-head">
                  <strong>{group.category || 'Skill Category'}</strong>
                  <button
                    type="button"
                    className="resume-editor__remove-btn"
                    onClick={() => removeArrayItem('skills', group.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="resume-editor__stack">
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Category Name</label>
                    <input
                      className="resume-editor__input"
                      value={group.category}
                      onChange={(e) =>
                        updateArrayItem(
                          'skills',
                          group.id,
                          'category',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">
                      Skills (comma-separated)
                    </label>
                    <input
                      className="resume-editor__input"
                      value={group.items}
                      onChange={(e) =>
                        updateArrayItem('skills', group.id, 'items', e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={addSkillGroup}
            >
              + Add Skill Category
            </button>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="resume-editor__stack">
            {resume.education.map((edu, idx) => (
              <div key={edu.id} className="resume-editor__card">
                <div className="resume-editor__card-head">
                  <strong>Education #{idx + 1}</strong>
                  <button
                    type="button"
                    className="resume-editor__remove-btn"
                    onClick={() => removeArrayItem('education', edu.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="resume-editor__grid">
                  <div className="resume-editor__field resume-editor__field--full">
                    <label className="resume-editor__label">
                      Degree / Certification
                    </label>
                    <input
                      className="resume-editor__input"
                      value={edu.degree}
                      onChange={(e) =>
                        updateArrayItem(
                          'education',
                          edu.id,
                          'degree',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Institution</label>
                    <input
                      className="resume-editor__input"
                      value={edu.institution}
                      onChange={(e) =>
                        updateArrayItem(
                          'education',
                          edu.id,
                          'institution',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Year</label>
                    <input
                      className="resume-editor__input"
                      value={edu.year}
                      onChange={(e) =>
                        updateArrayItem('education', edu.id, 'year', e.target.value)
                      }
                    />
                  </div>
                  <div className="resume-editor__field resume-editor__field--full">
                    <label className="resume-editor__label">
                      Highlights / Honors (optional)
                    </label>
                    <input
                      className="resume-editor__input"
                      value={edu.details}
                      onChange={(e) =>
                        updateArrayItem(
                          'education',
                          edu.id,
                          'details',
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={addEducation}
            >
              + Add Education
            </button>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="resume-editor__stack">
            {resume.projects.map((proj, idx) => (
              <div key={proj.id} className="resume-editor__card">
                <div className="resume-editor__card-head">
                  <strong>Project #{idx + 1}</strong>
                  <button
                    type="button"
                    className="resume-editor__remove-btn"
                    onClick={() => removeArrayItem('projects', proj.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="resume-editor__stack">
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Project Title</label>
                    <input
                      className="resume-editor__input"
                      value={proj.name}
                      onChange={(e) =>
                        updateArrayItem(
                          'projects',
                          proj.id,
                          'name',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Link (optional)</label>
                    <input
                      className="resume-editor__input"
                      value={proj.link}
                      onChange={(e) =>
                        updateArrayItem(
                          'projects',
                          proj.id,
                          'link',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="resume-editor__field">
                    <label className="resume-editor__label">Description</label>
                    <textarea
                      rows={3}
                      className="resume-editor__textarea"
                      value={proj.description}
                      onChange={(e) =>
                        updateArrayItem(
                          'projects',
                          proj.id,
                          'description',
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={addProject}
            >
              + Add Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeEditorForm;
