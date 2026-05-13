import type { Job } from "@/types/careers";

export const localRolesStorageKey = "clan-careers-admin-roles";
export const archivedRolesStorageKey = "clan-careers-archived-role-ids";
export const unpublishedRolesStorageKey = "clan-careers-unpublished-roles";

function readStoredJobs(storageKey: string) {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(storageKey);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? (parsedValue as Job[]) : [];
  } catch {
    return [];
  }
}

export function readLocalRoles() {
  return readStoredJobs(localRolesStorageKey);
}

export function writeLocalRoles(roles: Job[]) {
  window.localStorage.setItem(localRolesStorageKey, JSON.stringify(roles));
}

export function readUnpublishedRoles() {
  return readStoredJobs(unpublishedRolesStorageKey);
}

export function writeUnpublishedRoles(roles: Job[]) {
  window.localStorage.setItem(unpublishedRolesStorageKey, JSON.stringify(roles));
}

export function readArchivedRoleIds() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(archivedRolesStorageKey);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? (parsedValue as string[]) : [];
  } catch {
    return [];
  }
}

export function writeArchivedRoleIds(roleIds: string[]) {
  window.localStorage.setItem(archivedRolesStorageKey, JSON.stringify(roleIds));
}

export function getUnpublishedRoles(
  baseRoles: Job[],
  storedUnpublishedRoles: Job[],
  archivedRoleIds: string[] = [],
) {
  const storedRoleMap = new Map(storedUnpublishedRoles.map((role) => [role.id, role]));

  return archivedRoleIds
    .map((roleId) => storedRoleMap.get(roleId) ?? baseRoles.find((role) => role.id === roleId))
    .filter((role): role is Job => Boolean(role));
}

export function mergeRoles(
  baseRoles: Job[],
  localRoles: Job[],
  archivedRoleIds: string[] = [],
) {
  const archivedIds = new Set(archivedRoleIds);
  const activeLocalRoles = localRoles.filter((role) => !archivedIds.has(role.id));
  const localRoleIds = new Set(activeLocalRoles.map((role) => role.id));
  const activeBaseRoles = baseRoles.filter(
    (role) => !archivedIds.has(role.id) && !localRoleIds.has(role.id),
  );

  return [...activeLocalRoles, ...activeBaseRoles];
}
