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

Modules that have not moved yet keep the standard [Contribution Flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/).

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

CI does not enforce a file allowlist. Other supported files, such as `.required-features.json` and `*.tf.json`, still work. Hand-written READMEs, for example `examples/README.md`, `modules/README.md` or `tests/README.md`, are kept as authored.

`avm pre-commit` generates the `README.md` for each Terraform source scope: the module root, each submodule and each example. The root README uses `moduleDisplayName` as its heading, then `moduleDescription`, a link to the module's release notes, `README.notes.md`, the generated inputs and outputs, and the standard Data Collection and Trademarks footer. Example READMEs are headed `Example - <Title>`, derived from the folder name.

## Fork and branch

1. Microsoft FTEs with write access create a branch in `Azure/avm`.
1. Other contributors fork `Azure/avm` and open a pull request from the fork. Fork pull requests run `avm pr-check` without Azure credentials, then the module check fails with `Fork checks cannot run authenticated validation. Move the change to a branch in Azure/avm.` E2E labels do not give fork pull requests credentials. A maintainer reviews the change and moves it to a branch in `Azure/avm` to complete the checks.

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
1. **E2E tests:** add `PR: Run Required E2E Tests` to run the module's required examples, or `PR: Run All E2E Tests` to run the required and all optional examples. When a module has required examples, its check fails until one of these labels is added.
1. **Reruns:** for pull requests from a branch in `Azure/avm`, adding or removing an E2E label reruns `.Module - PR Check` automatically. This rerun can fail; if it does, re-run `.Module - PR Check` manually from the Actions tab.
1. **Do not merge:** the `Status: Do Not Merge :no_entry:` label fails the `.Platform - Check Labels` check.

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

A maintainer runs the `.Module - Release` workflow from `main`. Its current inputs are provisional:

1. `modulePath`: one exact module path, for example `tf/ptn/example-repo`. Leaving it blank releases every eligible module.
1. `targetCommit`: optional. The run targets the dispatched commit unless this is set, and either way the target must still be the current `main` commit. If `main` moves, run the workflow again.

For each selected module:

1. A module is released only if its tree has a net change since its previous tag.
1. The version bump is the highest label (`major` > `minor` > `patch`) across the merged pull requests that touched the module since that tag. For example, a `minor` and a `patch` release as `minor`.
1. On `0.x`, `major` releases as `minor`, and the pull request is listed under **Breaking changes**. Automated releases of `1.0.0` or later are blocked; only engineering owners can create those tags.
1. The workflow creates an annotated tag such as `tf/ptn/example-repo/0.2.0` and a GitHub Release in `Azure/avm`.

The `Repos: Terraform Publish` workflow in Tools then publishes each version:

1. It runs hourly at 17 minutes past the hour (UTC) for tags from the last seven days, and daily at 02:43 UTC as a backfill. Both schedules are best effort, and maintainers can also run it manually.
1. It fast-forwards the publishing repository's default branch with a `Publish vX.Y.Z` commit, creates the `vX.Y.Z` tag, then creates the release.
1. It then polls the Terraform Registry API for up to five minutes. If the version isn't listed in that time, it logs a warning and leaves the published version in place.

## Issues

1. Raise issues in [`Azure/avm`](https://github.com/Azure/avm/issues/new/choose) with the **AVM - Module Issue** form, and select the module path in **Module Name**. The list contains migrated root modules only (currently `tf/ptn/example-repo`). Raise issues for a submodule or multi-scope module under its parent module.
1. A scheduled workflow routes issues to the module's owners from the `owners` array in `metadata.json`, so routing is not immediate.
1. Issues for modules that have not moved yet stay in their standalone repository.
