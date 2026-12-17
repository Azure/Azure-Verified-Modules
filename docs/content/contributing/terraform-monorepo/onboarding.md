---
title: "Moving to the monorepo: what changes"
linktitle: Moving to the Monorepo
description: Short guide for owners of Terraform modules moving into the Azure/avm monorepo
weight: 8
---

This page summarizes what changes for module owners when a Terraform module moves into [`Azure/avm`](https://github.com/Azure/avm). The [Terraform Monorepo Contribution Guide]({{% siteparam base %}}/contributing/terraform-monorepo/) has the full detail.

1. **Where the module lives:** in `Azure/avm` under `tf/res/<family>/<module>`, `tf/ptn/<module>` or `tf/utl/<module>`. A module has moved when its [module index]({{% siteparam base %}}/indexes/) entry links to `https://github.com/Azure/avm/tree/main/tf/...` and its folder exists under `tf/` on `main`.
1. **Where you work:** create a branch in `Azure/avm` (or fork it). Run `avm` commands from inside the module folder. See [Contribution Flow]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/).
1. **Module folder:** no `_header.md`, `_footer.md` or `.terraform-docs.yml`. Put custom README text in an optional `README.notes.md`; `avm pre-commit` generates every `README.md`. Shared files such as `LICENSE` and `.gitignore` live at the repository root, and [these files fail the module check]({{% siteparam base %}}/contributing/terraform-monorepo/composition/#files-that-fail-the-module-check).
1. **Pull request labels:** every PR that changes `tf/` needs exactly one `major`, `minor` or `patch` label, which sets the next version, and the `PR: Run Required E2E Tests` or `PR: Run All E2E Tests` label; checks fail without them. A metadata-only PR also needs both labels (use `patch`), and its change ships with the module's next release. See [Raise or Update PR]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#6-raise-or-update-pr).
1. **Release notes:** optional extra notes go in a final `# Additional Release Notes` section of the PR body and are copied into the module's release notes. See [Raise or Update PR]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#6-raise-or-update-pr).
1. **Releasing:** you no longer create tags or GitHub Releases. A maintainer runs `.Module - Release` with your module path; it combines all unreleased merged PRs for the module and uses the highest label. An optional dry run previews the result. If your module is already at `1.0.0` or later, the AVM core team creates the release. See [Release]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#9-release).
1. **Publishing:** automation then pushes the version to your existing `Azure/terraform-<provider>-avm-*` repository and the Terraform Registry. No action is needed, and the Registry address does not change.
1. **Your old repository:** it becomes publishing-only. Do not open PRs or issues there.
1. **Open PRs and issues:** open PRs in the old repository are not moved; merge or close them before the module moves. We transfer your open issues to `Azure/avm` when your module moves.
1. **Issues:** raise new issues in `Azure/avm` with the **AVM - Module Issue** form, choosing your module in **Module Name**. See [Issues]({{% siteparam base %}}/contributing/terraform-monorepo/advanced/#issues).
1. **Reviewers and issue owners:** routed automatically from the `owners` array in your module's `metadata.json`.
