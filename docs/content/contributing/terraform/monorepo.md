---
title: Contributing to a Terraform module in Azure/avm
linktitle: Azure/avm Monorepo
description: Contribution flow for AVM Terraform modules developed in the Azure/avm monorepo
weight: 7
---

Terraform modules that have moved to the [`Azure/avm`](https://github.com/Azure/avm) monorepo are developed, tested and released there. Each module has its own root:

| Module type | Path                         |
| ----------- | ---------------------------- |
| Resource    | `tf/res/<family>/<module>`   |
| Pattern     | `tf/ptn/<module>`            |
| Utility     | `tf/utl/<module>`            |

The per-module `Azure/terraform-<provider>-avm-*` repositories (`<provider>` is `azurerm`, `azapi` or `azure`) are publishing endpoints for the Terraform Registry. Automation writes their content, `vX.Y.Z` tags and releases, and their `CONTRIBUTING.md` points to `Azure/avm`. Do not open pull requests or issues there. Module history has been imported into `Azure/avm`.

Modules that have not moved yet keep the standard [Contribution Flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/). A module has moved when its [module index]({{% siteparam base %}}/indexes/) entry links to `https://github.com/Azure/avm/tree/main/tf/...` and its folder exists under `tf/` on `Azure/avm` `main`.

## Module layout

### Recommended layout

1. `*.tf` files in the module root, direct `modules/<name>/` submodules and direct `examples/<name>/` examples.
1. `metadata.json` in the module root, holding the module identity and `owners`. See [Module Metadata]({{% siteparam base %}}/contributing/module-metadata/).
1. A generated `README.md` in the module root, each submodule and each example. Do not edit these.
1. An optional `README.notes.md` next to any generated `README.md`. Its text is added below the README heading; examples use it for their description.
1. Terraform tests (`*.tftest.hcl`) under `tests/unit/` and `tests/integration/`.
1. An optional `.e2eignore` in an example to exclude it from E2E tests.

Do not add `_header.md`, `_footer.md`, `.terraform-docs.yml`, `.gitignore`, or policy files such as `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` or `SUPPORT.md`. These are provided centrally by `Avm.Authoring` templates or the monorepo root.

### What CI enforces

CI has no file allowlist, so other supported files such as `.required-features.json` and `*.tf.json` still work. Hand-written READMEs, for example `examples/README.md`, `modules/README.md` or `tests/README.md`, are kept as authored.

The module check does fail (rule `avm.tf.monorepo-legacy-files-must-not-exist`) if the module root contains any of these leftovers from standalone repositories:

1. `.agents`, `.devcontainer`, `.github` or `.vscode`.
1. `.editorconfig`, `.gitattributes`, `.gitignore` or `.terraform-docs.yml`.
1. `AGENTS.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `LICENSE`, `SECURITY.md` or `SUPPORT.md`.
1. `Makefile`, `avm`, `avm.bat`, `avm.ps1` or `avm.config.json`.
1. `_header.md` or `_footer.md` in the module root, `examples/*/` or `modules/*/`.
1. `examples/.terraform-docs.yml` or `modules/.terraform-docs.yml`.
1. `locals.telemetry.tf`, `locals.version.tf.json` or `tests/unit/unit.go`.

`avm pre-commit` generates the `README.md` for each Terraform source scope: the module root, each submodule and each example. The root README uses `moduleDisplayName` as its heading, then `moduleDescription`, a link to the module's release notes, `README.notes.md`, the generated inputs and outputs, and the standard Data Collection and Trademarks footer. Example READMEs are headed `Example - <Title>`, derived from the folder name.

## Fork and branch

1. Microsoft FTEs with write access create a branch in `Azure/avm`.
1. Other contributors fork `Azure/avm` and open a pull request from the fork. Fork pull requests run `avm pr-check` without Azure credentials, then the module check fails with `Fork checks cannot run authenticated validation. Move the change to a branch in Azure/avm.` E2E labels do not give fork pull requests credentials. After reviewing the code, workflows and dependencies at the current head, an authorized FTE runs `avm release-branch --repository Azure/avm --pull-request <number>`. This opens a follow-up pull request from a branch in `Azure/avm`; add the release and E2E labels to that follow-up pull request.

## Local checks

1. Install `Avm.Authoring` from Microsoft Artifact Registry (`mcr.microsoft.com`) as described in [Prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/).
1. Run commands from the module root, or pass it with `-Path`. Do not run them from the `Azure/avm` root.
1. Run `avm pre-commit -Path <module-path>` and commit the result.
1. Run `avm pr-check -Path <module-path>` and fix any failures.
1. Run `avm test unit` or `avm test integration` for the tiers you changed.

## Pull request

1. **Title:** use a conventional commit title, `<type>[(<scope>)][!]: <description>`, for example `fix: handle empty input`. `<type>` is one of `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style` or `test`. The scope is optional; add `!` for a breaking change.
1. **Release label:** a pull request that changes `tf/` needs exactly one `major`, `minor` or `patch` label, and that label applies to every module it changes. A pull request with no `tf/` changes must have none. Do not use `no-release`.
1. **Release notes:** optional extra notes go in a final `# Additional Release Notes` section of the pull request body. That section is copied into the module's release notes.
1. **After merging:** the release reads each merged pull request's label, title and `# Additional Release Notes` when it runs, not when the pull request merges. Keep exactly one release label on a merged pull request. To change its bump before the module is released, change the label on the merged pull request. Do not edit these between approving and running a release.
1. **E2E tests:** add `PR: Run Required E2E Tests` to run the module's required examples, or `PR: Run All E2E Tests` to run the required and all optional examples. When a module has required examples, its check fails until one of these labels is added.
1. **Reruns:** for pull requests from a branch in `Azure/avm`, adding or removing an E2E label reruns `.Module - PR Check` automatically. This rerun can fail; if it does, re-run `.Module - PR Check` manually from the Actions tab.
1. **Do not merge:** the `Status: Do Not Merge :no_entry:` label fails the `.Platform - Check Labels` check. That check is not required for merging, so reviewers must not merge while the label is on.
1. **Reviewers:** the scheduled `Repos: PR Routing` workflow requests reviews from the module's `owners` in `metadata.json`, about every 15 minutes. `CODEOWNERS` only covers the repository root files and `.github/`.

`main` only accepts a merge when:

1. `Report check status`, which summarizes every changed module's checks, passes.
1. `Release labels / Validate release labels` passes.
1. The pull request has one approval, and code-owner review where `CODEOWNERS` applies.
1. Someone other than the last pusher has approved the latest push. Approvals are dismissed when new commits are pushed.
1. All review threads are resolved.

Authenticated checks and E2E tests run in the shared `avm-validation` environment using OpenID Connect, for modules enabled in the Tools test configuration. Test identities (`TEST_CLIENT_IDS`) and subscriptions are managed centrally, so contributors do not create identities or secrets.

### Dependabot pull requests

1. Dependabot opens weekly Terraform dependency updates for each module. `.Platform - Dependabot Pre-Commit` pushes the `avm pre-commit` fixes. The workflows for that push may wait for a maintainer to approve them.
1. A maintainer adds the release label and an E2E label. If the automatic rerun fails, re-run `.Module - PR Check` manually.

## Release

Merging does not release a module.

A maintainer runs the `.Module - Release` workflow from `main`; a run dispatched from any other branch fails. Its inputs are:

1. `modulePath`: one or more exact module paths, separated by commas or new lines. Leave it blank to release every module with pending changes; this requires approval.
1. `targetCommit`: optional full SHA of the current `main` commit. Leave it blank to use the dispatched commit.
1. `dryRun`: preview the release without creating tags or GitHub Releases. No approval is needed.
1. `authoringSource` and `authoringRef`: where to get `Avm.Authoring`. Keep the defaults.

To release:

1. Run with `dryRun` first and check the run summary. It lists each module with its current and next version, tag, bump and the pull requests driving it.
1. Run again without `dryRun`. With `modulePath` set, the release starts straight away. With `modulePath` blank, the run shows the same summary and waits for an engineering owner to approve it in the `publish-approval` environment, then releases exactly that selection.
1. The run fails if `main` has moved since it was dispatched. Run it again.

For example, after [Azure/avm#23](https://github.com/Azure/avm/pull/23) merged with a `patch` label, `tf/utl/network-ip-addresses` was released from `0.3.0` to `0.3.1`.

For each selected module:

1. A module is released only if its tree has a net change since its previous tag.
1. The version bump is the highest label (`major` > `minor` > `patch`) across the merged pull requests that touched the module since that tag. For example, a `minor` and a `patch` release as `minor`.
1. On `0.x`, `major` releases as `minor`, and the pull request is listed under **Breaking changes**. Automated releases of `1.0.0` or later are blocked; only engineering owners can create those tags.
1. The workflow creates an annotated tag such as `tf/utl/network-ip-addresses/0.3.1` and a GitHub Release in `Azure/avm`. Each new release becomes the repository's latest release.

The `Repos: Terraform Publish` workflow in Tools then publishes each version:

1. It runs hourly at 17 minutes past the hour (UTC) for tags from the last seven days, and daily at 02:43 UTC as a backfill. Both schedules are best effort, and maintainers can also run it manually.
1. It fast-forwards the publishing repository's default branch with a `Publish vX.Y.Z` commit, creates the `vX.Y.Z` tag, then creates the release.
1. It then polls the Terraform Registry API for up to five minutes. If the version isn't listed in that time, it logs a warning and leaves the published version in place.

## Issues

1. Raise issues in [`Azure/avm`](https://github.com/Azure/avm/issues/new/choose) with the **AVM - Module Issue** form, and select the module path in **Module Name**. The list is synced automatically from the module index every 6 hours, and each module appears once it has migrated. Raise issues for a submodule or multi-scope module under its parent module.
1. A scheduled workflow routes issues to the module's owners from the `owners` array in `metadata.json`, so routing is not immediate.
1. Issues for modules that have not moved yet stay in their standalone repository.
