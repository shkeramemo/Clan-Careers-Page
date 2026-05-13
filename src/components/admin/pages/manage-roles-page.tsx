"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PageHeader, Panel } from "@/components/admin/admin-ui";
import { useAdminRoles } from "@/components/admin/use-admin-roles";
import { sampleApplications } from "@/data/admin/applications";
import { jobTypes, type AdminRoleDraft, type Job } from "@/types/careers";

const roleLocations = ["Dubai, UAE", "Riyadh, KSA"] as const;
type RoleTab = "published" | "unpublished";

const emptyRoleDraft: AdminRoleDraft = {
  title: "",
  department: "",
  location: "Dubai, UAE",
  type: "Full-time",
  shortDescription: "",
  fullDescription: "",
  responsibilitiesText: "",
  requirementsText: "",
  benefitsText: "",
};

function splitLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function createDraftFromJob(role: Job): AdminRoleDraft {
  return {
    title: role.title,
    department: role.department,
    location: role.location,
    type: role.type,
    shortDescription: role.shortDescription,
    fullDescription: role.fullDescription,
    responsibilitiesText: role.responsibilities.join("\n"),
    requirementsText: role.requirements.join("\n"),
    benefitsText: role.benefits.join("\n"),
  };
}

function createJobFromDraft(id: string, draft: AdminRoleDraft): Job {
  return {
    id,
    title: draft.title.trim(),
    department: draft.department.trim(),
    location: draft.location.trim(),
    type: draft.type,
    shortDescription: draft.shortDescription.trim(),
    fullDescription: draft.fullDescription.trim(),
    responsibilities: splitLines(draft.responsibilitiesText),
    requirements: splitLines(draft.requirementsText),
    benefits: splitLines(draft.benefitsText),
  };
}

export function ManageRolesPage() {
  const { roles, unpublishedRoles, publishRole, removeRole, restoreRole, updateRole } =
    useAdminRoles();
  const [roleDraft, setRoleDraft] = useState<AdminRoleDraft>(emptyRoleDraft);
  const [editRoleDraft, setEditRoleDraft] = useState<AdminRoleDraft>(emptyRoleDraft);
  const [toastMessage, setToastMessage] = useState("");
  const [isRoleFormOpen, setIsRoleFormOpen] = useState(false);
  const [roleToEdit, setRoleToEdit] = useState<Job | null>(null);
  const [roleToUnpublish, setRoleToUnpublish] = useState<Job | null>(null);
  const [roleToRestore, setRoleToRestore] = useState<Job | null>(null);
  const [activeRoleTab, setActiveRoleTab] = useState<RoleTab>("published");

  function updateRoleDraft<Field extends keyof AdminRoleDraft>(
    field: Field,
    value: AdminRoleDraft[Field],
  ) {
    setRoleDraft((current) => ({ ...current, [field]: value }));
  }

  function updateEditRoleDraft<Field extends keyof AdminRoleDraft>(
    field: Field,
    value: AdminRoleDraft[Field],
  ) {
    setEditRoleDraft((current) => ({ ...current, [field]: value }));
  }

  function addRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const id = createSlug(roleDraft.title) || `role-${Date.now()}`;
    const role = createJobFromDraft(id, roleDraft);

    publishRole(role);
    setToastMessage(
      `${role.title} has been published successfully and is now visible on the careers page.`,
    );
    setRoleDraft(emptyRoleDraft);
    setIsRoleFormOpen(false);
  }

  function closeRoleForm() {
    setIsRoleFormOpen(false);
  }

  function openEditRole(role: Job) {
    setRoleToEdit(role);
    setEditRoleDraft(createDraftFromJob(role));
  }

  function saveEditedRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!roleToEdit) {
      return;
    }

    const role = createJobFromDraft(roleToEdit.id, editRoleDraft);
    updateRole(role);
    setToastMessage(`${role.title} has been updated successfully.`);
    setRoleToEdit(null);
    setEditRoleDraft(emptyRoleDraft);
  }

  function confirmUnpublishRole() {
    if (!roleToUnpublish) {
      return;
    }

    removeRole(roleToUnpublish.id);
    setToastMessage(
      `${roleToUnpublish.title} has been unpublished and removed from the careers page.`,
    );
    setRoleToUnpublish(null);
  }

  function confirmRestoreRole() {
    if (!roleToRestore) {
      return;
    }

    restoreRole(roleToRestore);
    setToastMessage(
      `${roleToRestore.title} has been restored to the careers page.`,
    );
    setRoleToRestore(null);
  }

  useEffect(() => {
    if (!isRoleFormOpen && !roleToEdit && !roleToUnpublish && !roleToRestore) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsRoleFormOpen(false);
        setRoleToEdit(null);
        setRoleToUnpublish(null);
        setRoleToRestore(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isRoleFormOpen, roleToEdit, roleToUnpublish, roleToRestore]);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => setToastMessage(""), 4500);

    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Roles & Applicants"
        title="Manage Roles"
        description="Create roles candidates can apply to and manage which opportunities are live on the careers page."
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-sm font-semibold text-[#fff7ea]">Role publishing</p>
          <p className="mt-1 text-sm leading-6 text-stone-400">
            Add a new opportunity only when HR is ready to publish it.
          </p>
        </div>
        <button
          type="button"
          aria-expanded={isRoleFormOpen}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-[#d8b46a] px-5 text-sm font-semibold text-[#090806] outline-none transition hover:bg-[#f0d99d] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
          onClick={() => setIsRoleFormOpen(true)}
        >
          Add a role
        </button>
      </div>

      {toastMessage ? (
        <SuccessToast message={toastMessage} onClose={() => setToastMessage("")} />
      ) : null}

      {isRoleFormOpen ? (
        <RoleFormModal
          roleDraft={roleDraft}
          submitLabel="Publish role draft"
          title="Post a new role"
          description="Write the position details candidates will see before applying."
          onClose={closeRoleForm}
          onSubmit={addRole}
          onUpdateRoleDraft={updateRoleDraft}
        />
      ) : null}

      {roleToEdit ? (
        <RoleFormModal
          roleDraft={editRoleDraft}
          submitLabel="Save changes"
          title="Edit role"
          description="Update the role details candidates see on the careers page."
          onClose={() => setRoleToEdit(null)}
          onSubmit={saveEditedRole}
          onUpdateRoleDraft={updateEditRoleDraft}
        />
      ) : null}

      {roleToUnpublish ? (
        <UnpublishRoleModal
          role={roleToUnpublish}
          onCancel={() => setRoleToUnpublish(null)}
          onConfirm={confirmUnpublishRole}
        />
      ) : null}

      {roleToRestore ? (
        <RestoreRoleModal
          role={roleToRestore}
          onCancel={() => setRoleToRestore(null)}
          onConfirm={confirmRestoreRole}
        />
      ) : null}

      <Panel
        eyebrow="Role workspace"
        title="Roles"
        description="Switch between public roles and closed roles without leaving the page."
      >
        <div
          role="tablist"
          aria-label="Role status"
          className="grid gap-2 rounded-2xl border border-white/10 bg-black/20 p-1 sm:inline-grid sm:grid-cols-2"
        >
          <RoleTabButton
            active={activeRoleTab === "published"}
            count={roles.length}
            label="Published roles"
            onClick={() => setActiveRoleTab("published")}
          />
          <RoleTabButton
            active={activeRoleTab === "unpublished"}
            count={unpublishedRoles.length}
            label="Unpublished roles"
            onClick={() => setActiveRoleTab("unpublished")}
          />
        </div>

        <div className="mt-5">
          {activeRoleTab === "published" ? (
            <section
              role="tabpanel"
              aria-label="Published roles"
              className="grid gap-4"
            >
              {roles.map((role) => (
                <RoleCard
                  key={role.id}
                  role={role}
                  actionLabel="Unpublish role"
                  actionTone="danger"
                  applicationsCount={getRoleApplicationCount(role.id)}
                  departmentTone="gold"
                  secondaryActionLabel="Edit role"
                  onSecondaryAction={() => openEditRole(role)}
                  onAction={() => setRoleToUnpublish(role)}
                />
              ))}
            </section>
          ) : (
            <section
              role="tabpanel"
              aria-label="Unpublished roles"
              className="grid gap-4"
            >
              {unpublishedRoles.length > 0 ? (
                unpublishedRoles.map((role) => (
                  <RoleCard
                    key={role.id}
                    role={role}
                    actionLabel="Restore role"
                    actionTone="gold"
                    applicationsCount={getRoleApplicationCount(role.id)}
                    departmentTone="muted"
                    onAction={() => setRoleToRestore(role)}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-6 text-stone-400">
                  No unpublished roles yet.
                </div>
              )}
            </section>
          )}
        </div>
      </Panel>
    </div>
  );
}

function getRoleApplicationCount(roleId: string) {
  return sampleApplications.filter((application) => application.jobId === roleId).length;
}

function SuccessToast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-[60] rounded-2xl border border-[#d8b46a]/40 bg-[#11100d] p-4 text-sm leading-6 text-[#fff7ea] shadow-2xl shadow-black/50 sm:bottom-auto sm:left-auto sm:right-6 sm:top-6 sm:w-full sm:max-w-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d8b46a]">
            Success
          </p>
          <p className="mt-1 text-stone-100">{message}</p>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-sm font-semibold text-stone-300 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11100d]"
          onClick={onClose}
        >
          x
        </button>
      </div>
    </div>
  );
}

function RoleTabButton({
  active,
  count,
  label,
  onClick,
}: {
  active: boolean;
  count: number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09] ${
        active
          ? "bg-[#d8b46a] text-[#090806]"
          : "text-stone-300 hover:bg-white/[0.05] hover:text-[#f0d99d]"
      }`}
      onClick={onClick}
    >
      <span>{label}</span>
      <span
        className={`rounded-lg px-2 py-0.5 text-xs ${
          active ? "bg-black/15 text-[#090806]" : "bg-white/10 text-stone-300"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function RoleCard({
  role,
  actionLabel,
  actionTone,
  applicationsCount,
  departmentTone,
  secondaryActionLabel,
  onAction,
  onSecondaryAction,
}: {
  role: Job;
  actionLabel: string;
  actionTone: "danger" | "gold";
  applicationsCount: number;
  departmentTone: "gold" | "muted";
  secondaryActionLabel?: string;
  onAction: () => void;
  onSecondaryAction?: () => void;
}) {
  const actionClassName =
    actionTone === "danger"
      ? "border-red-300/30 text-red-100 hover:border-red-300 hover:bg-red-500/10 focus-visible:ring-red-300"
      : "border-[#d8b46a]/40 text-[#f0d99d] hover:border-[#d8b46a] hover:bg-[#d8b46a]/10 focus-visible:ring-[#d8b46a]";

  return (
    <article className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-[#d8b46a]/50 hover:bg-black/30">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] ${
              departmentTone === "gold" ? "text-[#d8b46a]" : "text-stone-500"
            }`}
          >
            {role.department}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-[#fff7ea]">
            {role.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-stone-400">
            {role.shortDescription}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-lg border border-white/10 px-3 py-1 text-stone-300">
            {role.location}
          </span>
          <span className="rounded-lg border border-white/10 px-3 py-1 text-stone-300">
            {role.type}
          </span>
        </div>
      </div>
      <p className="mt-4 border-t border-white/10 pt-4 text-sm text-stone-400">
        {applicationsCount} applications linked to this role
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        {secondaryActionLabel && onSecondaryAction ? (
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-semibold text-stone-200 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onSecondaryAction}
            aria-label={`${secondaryActionLabel.replace(" role", "")} ${role.title}`}
          >
            {secondaryActionLabel}
          </button>
        ) : null}
        <button
          type="button"
          className={`inline-flex h-10 items-center justify-center rounded-lg border px-4 text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09] ${actionClassName}`}
          onClick={onAction}
          aria-label={`${actionLabel.replace(" role", "")} ${role.title}`}
        >
          {actionLabel}
        </button>
      </div>
    </article>
  );
}

function AdminInput({
  label,
  value,
  required,
  onChange,
}: {
  label: string;
  value: string;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
      {label}
      <input
        type="text"
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
      />
    </label>
  );
}

function UnpublishRoleModal({
  role,
  onCancel,
  onConfirm,
}: {
  role: Job;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="unpublish-role-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6"
      onMouseDown={onCancel}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0b0a08] p-5 shadow-2xl shadow-black/50 sm:p-6"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
          Confirm action
        </p>
        <h2
          id="unpublish-role-modal-title"
          className="mt-3 text-2xl font-semibold text-[#fff7ea]"
        >
          Unpublish {role.title}?
        </h2>
        <p className="mt-3 text-sm leading-6 text-stone-300">
          This will remove the role from the public careers page. Existing
          applications and candidate records can remain available in the admin
          workspace when backend persistence is connected.
        </p>

        <div className="mt-6 grid gap-3 sm:flex sm:justify-end">
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-stone-200 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-red-300/30 bg-red-500/10 px-5 text-sm font-semibold text-red-100 outline-none transition hover:border-red-300 hover:bg-red-500/20 focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onConfirm}
          >
            Unpublish role
          </button>
        </div>
      </div>
    </div>
  );
}

function RestoreRoleModal({
  role,
  onCancel,
  onConfirm,
}: {
  role: Job;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="restore-role-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6"
      onMouseDown={onCancel}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0b0a08] p-5 shadow-2xl shadow-black/50 sm:p-6"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
          Confirm action
        </p>
        <h2
          id="restore-role-modal-title"
          className="mt-3 text-2xl font-semibold text-[#fff7ea]"
        >
          Restore {role.title}?
        </h2>
        <p className="mt-3 text-sm leading-6 text-stone-300">
          This will publish the role again and make it visible on the public
          careers page for candidates to apply.
        </p>

        <div className="mt-6 grid gap-3 sm:flex sm:justify-end">
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-stone-200 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#d8b46a] px-5 text-sm font-semibold text-[#090806] outline-none transition hover:bg-[#f0d99d] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onConfirm}
          >
            Restore role
          </button>
        </div>
      </div>
    </div>
  );
}

function RoleFormModal({
  roleDraft,
  title,
  description,
  submitLabel,
  onClose,
  onSubmit,
  onUpdateRoleDraft,
}: {
  roleDraft: AdminRoleDraft;
  title: string;
  description: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onUpdateRoleDraft: <Field extends keyof AdminRoleDraft>(
    field: Field,
    value: AdminRoleDraft[Field],
  ) => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-form-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6"
      onMouseDown={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0a08] shadow-2xl shadow-black/50"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
              Post role
            </p>
            <h2
              id="role-form-modal-title"
              className="mt-2 text-2xl font-semibold text-[#fff7ea]"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-400">
              {description}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close role form"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-xl leading-none text-stone-300 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onClose}
          >
            <span aria-hidden="true">x</span>
          </button>
        </div>

        <div className="max-h-[calc(92vh-112px)] overflow-y-auto px-5 py-5 sm:px-6">
          <form className="grid gap-4" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminInput
                label="Job title"
                value={roleDraft.title}
                required
                onChange={(value) => onUpdateRoleDraft("title", value)}
              />
              <AdminInput
                label="Department"
                value={roleDraft.department}
                required
                onChange={(value) => onUpdateRoleDraft("department", value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
                Location
                <select
                  value={roleDraft.location}
                  required
                  onChange={(event) => onUpdateRoleDraft("location", event.target.value)}
                  className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
                >
                  {roleLocations.map((location) => (
                    <option key={location} value={location} className="bg-[#0d0c09]">
                      {location}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
                Type
                <select
                  value={roleDraft.type}
                  onChange={(event) =>
                    onUpdateRoleDraft("type", event.target.value as Job["type"])
                  }
                  className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
                >
                  {jobTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#0d0c09]">
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <AdminTextarea
              label="Short description"
              value={roleDraft.shortDescription}
              required
              rows={3}
              onChange={(value) => onUpdateRoleDraft("shortDescription", value)}
            />
            <AdminTextarea
              label="Full description"
              value={roleDraft.fullDescription}
              required
              rows={4}
              onChange={(value) => onUpdateRoleDraft("fullDescription", value)}
            />
            <AdminTextarea
              label="Responsibilities"
              hint="One item per line"
              value={roleDraft.responsibilitiesText}
              required
              rows={4}
              onChange={(value) => onUpdateRoleDraft("responsibilitiesText", value)}
            />
            <AdminTextarea
              label="Requirements"
              hint="One item per line"
              value={roleDraft.requirementsText}
              required
              rows={4}
              onChange={(value) => onUpdateRoleDraft("requirementsText", value)}
            />
            <AdminTextarea
              label="Benefits"
              hint="One item per line"
              value={roleDraft.benefitsText}
              required
              rows={3}
              onChange={(value) => onUpdateRoleDraft("benefitsText", value)}
            />

            <div className="mt-2 grid gap-3 border-t border-white/10 bg-[#0b0a08] pt-4 sm:flex sm:justify-end">
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-stone-200 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#d8b46a] px-5 text-sm font-semibold text-[#090806] outline-none transition hover:bg-[#f0d99d] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
              >
                {submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function AdminTextarea({
  label,
  hint,
  value,
  required,
  rows,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  required?: boolean;
  rows: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
      <span className="flex items-center justify-between gap-3">
        <span>{label}</span>
        {hint ? <span className="text-xs font-normal text-stone-500">{hint}</span> : null}
      </span>
      <textarea
        value={value}
        required={required}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className="resize-none rounded-lg border border-white/10 bg-black/25 px-3 py-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
      />
    </label>
  );
}
