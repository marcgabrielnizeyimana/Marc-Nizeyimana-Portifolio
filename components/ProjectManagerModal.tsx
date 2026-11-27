'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Database,
  Edit3,
  Info,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ALLOWED_STATUSES,
  parseListInput,
  validateProjectInput,
} from '@/lib/projects-logic';
import { Division, Project, ProjectInput, ProjectStatus } from '@/lib/types';

interface ProjectManagerModalProps {
  isOpen: boolean;
  defaultDivision: Division;
  projects: Project[];
  onClose: () => void;
  onProjectsUpdated: (projects: Project[]) => void;
}

interface FormState {
  title: string;
  division: Division;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  objective: string;
  technologiesText: string;
  methodologyText: string;
  keyFeaturesText: string;
  resultsText: string;
  projectUrl: string;
  githubUrl: string;
  thumbnailUrl: string;
  screenshots: string[];
}

function emptyForm(division: Division): FormState {
  return {
    title: '',
    division,
    category: '',
    status: division === 'web' ? 'In Development' : 'Portfolio Concept',
    shortDescription: '',
    overview: '',
    objective: '',
    technologiesText: division === 'web' ? 'HTML, CSS, JavaScript' : 'SQL, Excel, Power BI',
    methodologyText: '',
    keyFeaturesText: '',
    resultsText: '',
    projectUrl: '',
    githubUrl: '',
    thumbnailUrl: '',
    screenshots: [],
  };
}

function projectToForm(project: Project): FormState {
  return {
    title: project.title,
    division: project.division,
    category: project.category,
    status: project.status,
    shortDescription: project.shortDescription,
    overview: project.overview,
    objective: project.objective,
    technologiesText: project.technologies.join(', '),
    methodologyText: project.methodology.join('\n'),
    keyFeaturesText: project.keyFeatures.join('\n'),
    resultsText: (project.results || []).join('\n'),
    projectUrl: project.projectUrl || '',
    githubUrl: project.githubUrl || '',
    thumbnailUrl: project.thumbnailUrl || '',
    screenshots: project.screenshots || [],
  };
}

export default function ProjectManagerModal({
  isOpen,
  defaultDivision,
  projects,
  onClose,
  onProjectsUpdated,
}: ProjectManagerModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm(defaultDivision));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageUpload = async (
    file: File,
    target: 'thumbnail' | 'screenshot'
  ) => {
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Image upload failed.' });
        return;
      }
      if (target === 'thumbnail') {
        setForm((prev) => ({ ...prev, thumbnailUrl: data.url }));
      } else {
        setForm((prev) => ({
          ...prev,
          screenshots: [...prev.screenshots, data.url],
        }));
      }
      setFeedback({ type: 'success', text: `Uploaded ${data.filename} to server storage.` });
    } catch {
      setFeedback({ type: 'error', text: 'Network error during file upload.' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const payload: ProjectInput = {
      title: form.title,
      division: form.division,
      category: form.category,
      status: form.status,
      shortDescription: form.shortDescription,
      overview: form.overview || form.shortDescription,
      objective: form.objective,
      technologies: parseListInput(form.technologiesText, ','),
      methodology: parseListInput(form.methodologyText, '\n'),
      keyFeatures: parseListInput(form.keyFeaturesText, '\n'),
      results: parseListInput(form.resultsText, '\n'),
      projectUrl: form.projectUrl.trim() || undefined,
      githubUrl: form.githubUrl.trim() || undefined,
      thumbnailUrl: form.thumbnailUrl.trim() || undefined,
      screenshots: form.screenshots,
    };

    const check = validateProjectInput(payload);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const endpoint = editingId ? `/api/projects/${editingId}` : '/api/projects';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setFeedback({ type: 'error', text: data.error || 'Could not save project.' });
        return;
      }

      onProjectsUpdated(data.projects);
      setFeedback({
        type: 'success',
        text: editingId
          ? `Updated "${payload.title}" in ${payload.division === 'web' ? 'Web Development' : 'Data Analytics'}.`
          : `Added "${payload.title}" to ${payload.division === 'web' ? 'Web Development' : 'Data Analytics'}.`,
      });
      setEditingId(null);
      setForm(emptyForm(form.division));
    } catch {
      setFeedback({ type: 'error', text: 'Failed to connect to project API.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: Project) => {
    setFeedback(null);
    try {
      const res = await fetch(`/api/projects/${project.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Delete failed.' });
        return;
      }
      onProjectsUpdated(data.projects);
      if (editingId === project.id) {
        setEditingId(null);
        setForm(emptyForm(defaultDivision));
      }
      setFeedback({ type: 'success', text: `Removed "${project.title}".` });
    } catch {
      setFeedback({ type: 'error', text: 'Network error while deleting project.' });
    }
  };

  const handleResetDefaults = async () => {
    setFeedback(null);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = await res.json();
      if (res.ok) {
        onProjectsUpdated(data.projects);
        setEditingId(null);
        setForm(emptyForm(defaultDivision));
        setFeedback({ type: 'success', text: 'Restored default portfolio projects.' });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Failed to restore default projects.' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0.9, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#DCE1E4] bg-[#ECF0F3]/95 px-5 py-4">
          <div>
            <h2 id="project-manager-title" className="text-lg font-bold text-[#1E2125]">
              Project Upload &amp; Management Dashboard
            </h2>
            <p className="text-xs text-[#64748B]">
              Add, edit, or remove projects across Web Development and Data Analytics
            </p>
          </div>

          <button
            type="button"
            aria-label="Close project manager"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1E2125] hover:text-[#FF014F]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-12">
          {/* Left: Add / Edit Form */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7" noValidate>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1E2125]">
                {editingId ? 'Edit Existing Project' : 'Add New Project'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setErrors({});
                    setForm(emptyForm(defaultDivision));
                  }}
                  className="text-xs font-semibold text-[#FF014F] hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-xs ${
                  feedback.type === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-rose-300 bg-rose-50 text-rose-900'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pm-title" className="block text-xs font-semibold text-[#3C3E41]">
                  Project Title *
                </label>
                <input
                  id="pm-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Retail Inventory Dashboard"
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
              </div>

              <div>
                <label htmlFor="pm-division" className="block text-xs font-semibold text-[#3C3E41]">
                  Portfolio Division *
                </label>
                <select
                  id="pm-division"
                  value={form.division}
                  onChange={(e) =>
                    setForm({ ...form, division: e.target.value as Division })
                  }
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                >
                  <option value="web">Web Development</option>
                  <option value="data">Data Analytics</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pm-category" className="block text-xs font-semibold text-[#3C3E41]">
                  Project Category *
                </label>
                <input
                  id="pm-category"
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="e.g. Corporate Web Platform"
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.category && (
                  <p className="mt-1 text-xs text-rose-600">{errors.category}</p>
                )}
              </div>

              <div>
                <label htmlFor="pm-status" className="block text-xs font-semibold text-[#3C3E41]">
                  Project Status *
                </label>
                <select
                  id="pm-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as ProjectStatus })
                  }
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                >
                  {ALLOWED_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="pm-short" className="block text-xs font-semibold text-[#3C3E41]">
                Short Description *
              </label>
              <textarea
                id="pm-short"
                rows={2}
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                placeholder="Concise summary displayed on project cards..."
                className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
              />
              {errors.shortDescription && (
                <p className="mt-1 text-xs text-rose-600">{errors.shortDescription}</p>
              )}
            </div>

            <div>
              <label htmlFor="pm-tech" className="block text-xs font-semibold text-[#3C3E41]">
                Technologies / Tools (comma-separated) *
              </label>
              <input
                id="pm-tech"
                type="text"
                value={form.technologiesText}
                onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
                placeholder="HTML, CSS, JavaScript, WordPress"
                className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
              />
              {errors.technologies && (
                <p className="mt-1 text-xs text-rose-600">{errors.technologies}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pm-overview" className="block text-xs font-semibold text-[#3C3E41]">
                  Full Overview
                </label>
                <textarea
                  id="pm-overview"
                  rows={2}
                  value={form.overview}
                  onChange={(e) => setForm({ ...form, overview: e.target.value })}
                  placeholder="Detailed context for the project details view..."
                  className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
              </div>

              <div>
                <label htmlFor="pm-objective" className="block text-xs font-semibold text-[#3C3E41]">
                  Business Problem / Objective
                </label>
                <textarea
                  id="pm-objective"
                  rows={2}
                  value={form.objective}
                  onChange={(e) => setForm({ ...form, objective: e.target.value })}
                  placeholder="What goal or problem does this project solve?"
                  className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pm-methodology" className="block text-xs font-semibold text-[#3C3E41]">
                  Methodology (one step per line)
                </label>
                <textarea
                  id="pm-methodology"
                  rows={3}
                  value={form.methodologyText}
                  onChange={(e) => setForm({ ...form, methodologyText: e.target.value })}
                  placeholder="Step 1&#10;Step 2"
                  className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
              </div>

              <div>
                <label htmlFor="pm-features" className="block text-xs font-semibold text-[#3C3E41]">
                  Key Features (one per line)
                </label>
                <textarea
                  id="pm-features"
                  rows={3}
                  value={form.keyFeaturesText}
                  onChange={(e) => setForm({ ...form, keyFeaturesText: e.target.value })}
                  placeholder="Feature 1&#10;Feature 2"
                  className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pm-results" className="block text-xs font-semibold text-[#3C3E41]">
                Results &amp; Findings (optional, one per line)
              </label>
              <textarea
                id="pm-results"
                rows={2}
                value={form.resultsText}
                onChange={(e) => setForm({ ...form, resultsText: e.target.value })}
                placeholder="Only add verified outcomes or analytical findings..."
                className="neu-inset mt-1.5 w-full rounded-lg p-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pm-live-url" className="block text-xs font-semibold text-[#3C3E41]">
                  Live Project URL (optional)
                </label>
                <input
                  id="pm-live-url"
                  type="url"
                  value={form.projectUrl}
                  onChange={(e) => setForm({ ...form, projectUrl: e.target.value })}
                  placeholder="https://..."
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.projectUrl && (
                  <p className="mt-1 text-xs text-rose-600">{errors.projectUrl}</p>
                )}
              </div>

              <div>
                <label htmlFor="pm-github-url" className="block text-xs font-semibold text-[#3C3E41]">
                  GitHub Repository URL (optional)
                </label>
                <input
                  id="pm-github-url"
                  type="url"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  placeholder="https://github.com/..."
                  className="neu-inset mt-1.5 min-h-[40px] w-full rounded-lg px-3 text-sm text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
                {errors.githubUrl && (
                  <p className="mt-1 text-xs text-rose-600">{errors.githubUrl}</p>
                )}
              </div>
            </div>

            {/* Thumbnail & Screenshot Upload */}
            <div className="neu-surface space-y-3 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1E2125]">
                  Thumbnail &amp; Screenshots
                </span>
                <div className="flex flex-wrap gap-2">
                  <label className="neu-surface-sm inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#FF014F]">
                    <Upload className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{uploading ? 'Uploading...' : 'Upload Thumbnail'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      disabled={uploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file, 'thumbnail');
                        e.target.value = '';
                      }}
                    />
                  </label>

                  <label className="neu-surface-sm inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#1E2125] hover:text-[#FF014F]">
                    <Plus className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                    <span>Add Screenshot</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      disabled={uploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file, 'screenshot');
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="pm-thumb-url" className="block text-xs text-[#64748B]">
                  Or paste a thumbnail URL / uploaded path
                </label>
                <input
                  id="pm-thumb-url"
                  type="text"
                  value={form.thumbnailUrl}
                  onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                  placeholder="/uploads/..."
                  className="neu-inset mt-1 min-h-[38px] w-full rounded-lg px-3 text-xs text-[#1E2125] focus:outline-2 focus:outline-[#FF014F]"
                />
              </div>

              {form.screenshots.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {form.screenshots.map((s, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded border border-[#DCE1E4] bg-white px-2 py-1 font-mono text-[11px] text-[#3C3E41]"
                    >
                      <span className="max-w-[160px] truncate">{s}</span>
                      <button
                        type="button"
                        aria-label={`Remove screenshot ${idx + 1}`}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            screenshots: prev.screenshots.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-[#64748B] hover:text-[#FF014F]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
            >
              <Check className="h-4 w-4" strokeWidth={1.6} />
              <span>
                {saving
                  ? 'Saving Project...'
                  : editingId
                    ? 'Save Project Changes'
                    : 'Save & Publish to Portfolio'}
              </span>
            </button>
          </form>

          {/* Right: Existing Catalog & Storage Architecture Note */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1E2125]">
                Saved Projects ({projects.length})
              </h3>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="neu-surface-sm inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#3C3E41] hover:text-[#FF014F]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                <span>Reset Samples</span>
              </button>
            </div>

            <div className="max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="neu-surface flex items-center justify-between gap-3 rounded-xl p-3.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#1E2125]">
                      {p.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#64748B]">
                      <span>{p.division === 'web' ? 'Web Dev' : 'Data Analytics'}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{p.status}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={`Edit ${p.title}`}
                      onClick={() => {
                        setEditingId(p.id);
                        setErrors({});
                        setFeedback(null);
                        setForm(projectToForm(p));
                      }}
                      className="neu-surface-sm inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#1E2125] hover:text-[#FF014F]"
                    >
                      <Edit3 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${p.title}`}
                      onClick={() => handleDelete(p)}
                      className="neu-surface-sm inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#1E2125] hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="neu-surface rounded-xl p-4 text-xs leading-relaxed text-[#3C3E41]">
              <div className="flex items-center gap-2 font-semibold text-[#1E2125]">
                <Database className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                <span>How Project Persistence Works</span>
              </div>
              <p className="mt-2">
                Projects are stored in <code className="font-semibold text-[#1E2125]">data/projects.json</code>{' '}
                and uploaded images are written to{' '}
                <code className="font-semibold text-[#1E2125]">public/uploads/</code> via Next.js API routes.
              </p>
              <div className="mt-2 flex items-start gap-2 text-[#64748B]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF014F]" strokeWidth={1.6} />
                <span>
                  For serverless hosting with read-only disks (e.g. Vercel), connect an object
                  store (Vercel Blob, Cloudinary, or S3) and a managed database or commit updates
                  to <code className="font-semibold text-[#1E2125]">lib/projects-seed.ts</code>.
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
