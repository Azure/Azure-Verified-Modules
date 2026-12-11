---
title: Azure Verified Modules GitHub App
linktitle: Azure Verified Modules GitHub App
description: Azure Verified Modules GitHub App for the Azure Verified Modules (AVM) program's repositories
---

## Overview

The **Azure Verified Modules GitHub App** is represented as a [GitHub App](https://github.com/apps/azure-verified-modules). This app automates various repository management tasks across the Azure Verified Modules program's repositories, including issue triage, pull request labeling, and documentation updates.

The published `governance/apiSpecsList.json` remains available for consumers, but no AVM repository workflow refreshes it. Bicep repository maintenance workflows run from the AVM tools repository using separately scoped GitHub App tokens. Legacy `APP_ID`, `APP_PRIVATE_KEY`, `TEAM_LINTER_APP_ID`, and `TEAM_LINTER_PRIVATE_KEY` credentials are retained for separate credential-lifecycle review and are not used by a current repository workflow.

---

## BRM Repository Automation

The [AVM tools repository](https://github.com/Azure/azure-verified-modules-tools/tree/main/repository-management) hosts the workflows for [BRM](https://aka.ms/BRM). Owner routing uses the [published module catalog](https://github.com/Azure/Azure-Verified-Modules/blob/main/docs/static/module-indexes/v1/modules.json) and reads a module's root `metadata.json` when the catalog has not yet caught up or the pull request changes that metadata. Child modules inherit root ownership. The CSV indexes show only the first two individual owners and are not the routing source; submit owner changes through the [metadata review process]({{% siteparam base %}}/contributing/module-metadata/).

- [Pull request reviewer routing](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-pr-reviewer-routing.yml) requests the owners of affected modules (excluding the author), applies triage labels, and requests `@Azure/azure-verified-modules-module-owners` for ownerless modules. Review requests and labels do not impose a module-owner approval requirement for ordinary Bicep code changes.
- [Issue owner routing](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-issue-owner-routing.yml) labels module issues by class, mentions their owners, and assigns individual owners while respecting manual assignment decisions. For orphaned modules it mentions the tooling contributors team instead of assigning a module owner.
- [Workflow failure issues](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-workflow-failure-issues.yml) tracks failed module and shared check/publish runs with issues, mentions the owners, assigns the first individual owner when available, and closes tracking issues when the latest completed run no longer reports failure. Orphaned-module and shared-workflow issues mention the tooling contributors team.
- [Module list sync](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-module-list-sync.yml) compares the issue-template dropdown with top-level `Available` and `Orphaned` Bicep entries in the published catalog. When it changes, a verified bot-generated pull request updates the dropdown and is auto-merged rather than opening a drift-report issue.

These workflows support manual dispatch. Their schedules are enabled separately; the presence of a workflow alone does not mean periodic routing is running.

---

## Summary

The AVM repository workflows and the tools-repository workflows support issue triage, reviewer notifications, and module maintenance. Review and merge requirements come from repository rules and the protected metadata [`CODEOWNERS` rule]({{% siteparam base %}}/spec/SNFR20#codeowners-file), not from reviewer requests or triage labels.
