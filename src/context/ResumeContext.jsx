import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { DEFAULT_RESUME_DATA } from '../constants';
import { storageService } from '../services/storage';

const RESUMES_STORAGE_KEY = 'jervix_user_resumes';

const ResumeContext = createContext(null);

function loadInitialResumes() {
  const saved = storageService.get(RESUMES_STORAGE_KEY);
  if (Array.isArray(saved) && saved.length > 0) {
    return saved;
  }
  return [{ ...DEFAULT_RESUME_DATA, updatedAt: new Date().toISOString() }];
}

export function ResumeProvider({ children }) {
  const [resumes, setResumes] = useState(loadInitialResumes);
  const [activeResumeId, setActiveResumeId] = useState(
    () => loadInitialResumes()[0].id
  );

  const persistResumes = useCallback((nextResumes) => {
    setResumes(nextResumes);
    storageService.set(RESUMES_STORAGE_KEY, nextResumes);
  }, []);

  const activeResume = useMemo(
    () =>
      resumes.find((item) => item.id === activeResumeId) || resumes[0],
    [resumes, activeResumeId]
  );

  const updateActiveResume = useCallback(
    (updater) => {
      const nextResumes = resumes.map((item) => {
        if (item.id !== activeResume.id) {
          return item;
        }
        const nextValue =
          typeof updater === 'function'
            ? updater(item)
            : { ...item, ...updater };
        return {
          ...nextValue,
          updatedAt: new Date().toISOString(),
        };
      });
      persistResumes(nextResumes);
    },
    [resumes, activeResume.id, persistResumes]
  );

  const createNewResume = useCallback(
    (themeId = 'jervix-classic') => {
      const newId = `resume-${Date.now()}`;
      const newResume = {
        ...DEFAULT_RESUME_DATA,
        id: newId,
        title: `Untitled Resume ${resumes.length + 1}`,
        themeId,
        updatedAt: new Date().toISOString(),
      };
      persistResumes([newResume, ...resumes]);
      setActiveResumeId(newId);
      return newResume;
    },
    [resumes, persistResumes]
  );

  const deleteResume = useCallback(
    (resumeId) => {
      if (resumes.length <= 1) {
        return;
      }
      const remaining = resumes.filter((item) => item.id !== resumeId);
      persistResumes(remaining);
      if (activeResumeId === resumeId) {
        setActiveResumeId(remaining[0].id);
      }
    },
    [resumes, activeResumeId, persistResumes]
  );

  const value = useMemo(
    () => ({
      resumes,
      activeResume,
      activeResumeId: activeResume?.id,
      setActiveResumeId,
      updateActiveResume,
      createNewResume,
      deleteResume,
    }),
    [
      resumes,
      activeResume,
      updateActiveResume,
      createNewResume,
      deleteResume,
    ]
  );

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return ctx;
}
