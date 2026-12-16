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

The per-module `Azure/terraform-azurerm-avm-*` repositories are publishing endpoints for the Terraform Registry. Automation writes their content, `vX.Y.Z` tags and releases, and their `CONTRIBUTING.md` points to `Azure/avm`. Do not open pull requests or issues there. Module history has been imported into `Azure/avm`.

Modules that have not moved yet follow the standard [Contribution Flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/).

## Module layout

A module root contains only:

1. `*.tf` files, including direct `modules/<name>/` submodules and `examples/<name>/` examples.
1. `README.md` in the module root, each submodule and each example. These are generated; do not edit them.
1. `metadata.json` in the module root, holding the module identity and `owners`. See [Module Metadata]({{% siteparam base %}}/contributing/module-metadata/).
1. An optional `README.notes.md` in the module root, a submodule or an example. Its text is added below the README heading; examples use it for their description.
1. Terraform tests (`*.tftest.hcl`) under `tests/unit/` and `tests/integration/`.
1. An optional `.e2eignore` in an example to exclude it from E2E tests.

Do not add `_header.md`, `_footer.md`, `.terraform-docs.yml`, `.gitignore`, or policy files such as `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` or `SUPPORT.md`. These are provided centrally by `Avm.Authoring` templates or the monorepo root.

`avm pre-commit` generates each `README.md`. The root README uses `moduleDisplayName` as its heading, then `moduleDescription`, a link to the module's release notes, `README.notes.md`, the generated inputs and outputs, and the standard Data Collection and Trademarks footer. Example READMEs are headed `Example - <Title>`, derived from the folder name.

## Fork and branch

1. Microsoft FTEs with write access create a branch in `Azure/avm`.
1. Other contributors fork `Azure/avm` and open a pull request from the fork. Fork pull requests run `avm pr-check` without Azure credentials, then the module check fails with `Fork checks cannot run authenticated validation. Move the change to a branch in Azure/avm.` A maintainer reviews the change and moves it to a branch in `Azure/avm` to complete the checks.

## Local checks

1. Install `Avm.Authoring` from Microsoft Artifact Registry (`mcr.microsoft.com`) as described in [Prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/).
1. Run commands from the module root, or pass it with `-Path`. Do not run them from the `Azure/avm` root.
1. Run `avm pre-commit -Path <module-path>` and commit the result.
1. Run `avm pr-check -Path <module-path>` and fix any failures.
1. Run `avm test unit` or `avm test integration` for the tiers you changed.

## Pull request

1. **Title:** use a conventional commit title, `<type>(<scope>)!: <description>`, where `<type>` is one of `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style` or `test`. Use `!` for a breaking change.
1. **Release label:** a pull request that changes `tf/` needs exactly one `major`, `minor` or `patch` label. A pull request with no `tf/` changes must have none. Do not use `no-release`. One label applies to every module the pull request changes.
1. **Release notes:** optional extra notes go in a final `# Additional Release Notes` section of the pull request body. That section is copied into the module's release notes.
1. **E2E tests:** add `PR: Run Required E2E Tests` to run the module's required examples, or `PR: Run All E2E Tests` to run the required and all optional examples. When a module has required examples, its check fails until one of these labels is added. Adding or removing either label reruns the checks automatically.
1. **Do not merge:** the `Status: Do Not Merge :no_entry:` label fails the `.Platform - Check Labels` check.
1. **Merge:** `main` requires one approval, linear history, and two passing checks: `Report check status`, which summarizes every changed module's checks, and `Release labels / Validate release labels`.

E2E tests run in the shared `avm-validation` environment using OpenID Connect. Test identities (`TEST_CLIENT_IDS`) and subscriptions are managed centrally, so contributors do not create identities or secrets.

### Dependabot pull requests

1. Dependabot opens weekly Terraform dependency updates for each module. `.Platform - Dependabot Pre-Commit` commits the `avm pre-commit` fixes.
1. A maintainer adds the release label and an E2E label, then re-runs the failed `.Module - PR Check` run from the Actions tab. Changing labels does not rerun checks that Dependabot triggered.

## Release

Merging does not release a module.

1. A maintainer runs the `.Module - Release` workflow on `main` and sets `modulePath` to the module path. The run must target the current `main` commit; if `main` moves, run it again.
1. The workflow combines every pull request merged for that module since its last release and applies the highest label. For example, a pending `minor` and a `patch` release as `minor`.
1. On `0.x` versions, `major` releases as `minor`, and the pull request is listed under **Breaking changes**. Releases of `1.0.0` or later are currently blocked.
1. After approval in the `publish-approval` environment, the workflow creates the tag `tf/<module-path>/X.Y.Z` and a GitHub Release in `Azure/avm`.
1. The scheduled `Repos: Terraform Publish` workflow then pushes a `Publish vX.Y.Z` commit, the `vX.Y.Z` tag and a release to the publishing repository. The Terraform Registry picks up the new tag from there.
1. The publisher checks the Registry for up to five minutes. A Registry delay only produces a warning; the published version is unaffected.

| Step                                   | When                                                                                         |
| -------------------------------------- | -------------------------------------------------------------------------------------------- |
| `Azure/avm` tag and release            | Minutes after the release run is approved                                                    |
| Publishing repository `vX.Y.Z`         | The next hourly run at 17 minutes past the hour (UTC), for tags from the last seven days; a daily run at 02:43 UTC publishes anything missed |
| Terraform Registry                     | Shortly after the publishing repository tag                                                  |

## Issues

1. Raise issues in [`Azure/avm`](https://github.com/Azure/avm/issues/new/choose) with the **AVM - Module Issue** form, and select the module path in **Module Name**. Only modules that have moved to the monorepo are listed.
1. Issues are routed to the module's owners from the `owners` array in `metadata.json`.
