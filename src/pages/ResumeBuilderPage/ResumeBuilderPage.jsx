import React from 'react';
import { DashboardLayout } from '../../layouts';
import { useResume } from '../../context';
import {
  AtsChecklistPanel,
  ResumeEditorForm,
  ResumePreview,
} from '../../features/resume-builder';
import './ResumeBuilderPage.scss';

function ResumeBuilderPage() {
  const {
    resumes,
    activeResume,
    setActiveResumeId,
    updateActiveResume,
    createNewResume,
    deleteResume,
  } = useResume();

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <DashboardLayout
      title="ATS Resume Builder"
      subtitle="Add your details, select a Jervix ATS-friendly theme, and export to PDF."
      actions={
        <div className="resume-builder__top-actions">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => createNewResume(activeResume.themeId)}
          >
            + New Resume
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={handlePrintPdf}
          >
            Download / Print PDF
          </button>
        </div>
      }
    >
      <div className="resume-builder">
        <div className="resume-builder__toolbar">
          <div className="resume-builder__toolbar-field">
            <label
              htmlFor="resume-select"
              className="resume-builder__toolbar-label"
            >
              Active Resume Draft
            </label>
            <select
              id="resume-select"
              className="resume-builder__select"
              value={activeResume.id}
              onChange={(e) => setActiveResumeId(e.target.value)}
            >
              {resumes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="resume-builder__toolbar-field resume-builder__toolbar-field--grow">
            <label
              htmlFor="resume-title-input"
              className="resume-builder__toolbar-label"
            >
              Draft Title
            </label>
            <input
              id="resume-title-input"
              className="resume-builder__title-input"
              value={activeResume.title}
              onChange={(e) =>
                updateActiveResume({ title: e.target.value })
              }
            />
          </div>

          {resumes.length > 1 && (
            <button
              type="button"
              className="resume-builder__delete-btn"
              onClick={() => deleteResume(activeResume.id)}
            >
              Delete Draft
            </button>
          )}
        </div>

        <div className="resume-builder__workspace">
          <div className="resume-builder__left">
            <AtsChecklistPanel
              resume={activeResume}
              onSelectTheme={(themeId) => updateActiveResume({ themeId })}
            />
            <ResumeEditorForm
              resume={activeResume}
              onUpdate={updateActiveResume}
            />
          </div>

          <div className="resume-builder__right">
            <div className="resume-builder__preview-bar">
              <span>Live ATS-Friendly Preview</span>
              <span className="resume-builder__autosave">Auto-saved locally</span>
            </div>
            <ResumePreview resume={activeResume} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ResumeBuilderPage;
