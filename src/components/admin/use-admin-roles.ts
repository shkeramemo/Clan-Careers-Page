"use client";

import { useEffect, useState } from "react";
import { jobs as initialJobs } from "@/data/jobs";
import {
  getUnpublishedRoles,
  mergeRoles,
  readArchivedRoleIds,
  readLocalRoles,
  readUnpublishedRoles,
  writeArchivedRoleIds,
  writeLocalRoles,
  writeUnpublishedRoles,
} from "@/lib/local-roles";
import type { Job } from "@/types/careers";

export function useAdminRoles() {
  const [roles, setRoles] = useState<Job[]>(initialJobs);
  const [publishedLocalRoles, setPublishedLocalRoles] = useState<Job[]>([]);
  const [archivedRoleIds, setArchivedRoleIds] = useState<string[]>([]);
  const [unpublishedRoles, setUnpublishedRoles] = useState<Job[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      const localRoles = readLocalRoles();
      const archivedIds = readArchivedRoleIds();
      const storedUnpublishedRoles = readUnpublishedRoles();
      setPublishedLocalRoles(localRoles);
      setArchivedRoleIds(archivedIds);
      setUnpublishedRoles(
        getUnpublishedRoles(initialJobs, storedUnpublishedRoles, archivedIds),
      );
      setRoles(mergeRoles(initialJobs, localRoles, archivedIds));
    });
  }, []);

  function publishRole(role: Job) {
    const nextLocalRoles = [role, ...publishedLocalRoles];
    const nextArchivedRoleIds = archivedRoleIds.filter((roleId) => roleId !== role.id);
    const nextUnpublishedRoles = unpublishedRoles.filter(
      (unpublishedRole) => unpublishedRole.id !== role.id,
    );

    setPublishedLocalRoles(nextLocalRoles);
    setArchivedRoleIds(nextArchivedRoleIds);
    setUnpublishedRoles(nextUnpublishedRoles);
    setRoles(mergeRoles(initialJobs, nextLocalRoles, nextArchivedRoleIds));
    writeLocalRoles(nextLocalRoles);
    writeArchivedRoleIds(nextArchivedRoleIds);
    writeUnpublishedRoles(nextUnpublishedRoles);
  }

  function removeRole(roleId: string) {
    const roleToUnpublish = roles.find((role) => role.id === roleId);
    const nextLocalRoles = publishedLocalRoles.filter((role) => role.id !== roleId);
    const nextArchivedRoleIds = Array.from(new Set([...archivedRoleIds, roleId]));
    const nextUnpublishedRoles = roleToUnpublish
      ? [
          roleToUnpublish,
          ...unpublishedRoles.filter((role) => role.id !== roleToUnpublish.id),
        ]
      : unpublishedRoles;

    setPublishedLocalRoles(nextLocalRoles);
    setArchivedRoleIds(nextArchivedRoleIds);
    setUnpublishedRoles(nextUnpublishedRoles);
    setRoles(mergeRoles(initialJobs, nextLocalRoles, nextArchivedRoleIds));
    writeLocalRoles(nextLocalRoles);
    writeArchivedRoleIds(nextArchivedRoleIds);
    writeUnpublishedRoles(nextUnpublishedRoles);
  }

  function restoreRole(role: Job) {
    const nextArchivedRoleIds = archivedRoleIds.filter((roleId) => roleId !== role.id);
    const nextUnpublishedRoles = unpublishedRoles.filter(
      (unpublishedRole) => unpublishedRole.id !== role.id,
    );
    const nextLocalRoles = [
      role,
      ...publishedLocalRoles.filter((localRole) => localRole.id !== role.id),
    ];

    setPublishedLocalRoles(nextLocalRoles);
    setArchivedRoleIds(nextArchivedRoleIds);
    setUnpublishedRoles(nextUnpublishedRoles);
    setRoles(mergeRoles(initialJobs, nextLocalRoles, nextArchivedRoleIds));
    writeLocalRoles(nextLocalRoles);
    writeArchivedRoleIds(nextArchivedRoleIds);
    writeUnpublishedRoles(nextUnpublishedRoles);
  }

  function updateRole(role: Job) {
    const nextLocalRoles = [
      role,
      ...publishedLocalRoles.filter((localRole) => localRole.id !== role.id),
    ];

    setPublishedLocalRoles(nextLocalRoles);
    setRoles(mergeRoles(initialJobs, nextLocalRoles, archivedRoleIds));
    writeLocalRoles(nextLocalRoles);
  }

  return { roles, unpublishedRoles, publishRole, removeRole, restoreRole, updateRole };
}
