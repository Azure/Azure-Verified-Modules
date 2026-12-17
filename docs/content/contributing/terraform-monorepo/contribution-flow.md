---
title: Terraform Contribution Flow
linktitle: Contribution Flow
description: Contribution flow for AVM Terraform modules in the Azure/avm monorepo — for module owners and contributors with or without upstream access.
weight: 2
---

This guide covers the end-to-end contribution flow for AVM Terraform modules in [`Azure/avm`](https://github.com/Azure/avm).
Whether you are a **module owner**, an approved upstream contributor, or an external contributor working from a fork, the core workflow is the same — the key differences are called out using tabs below.

{{% notice style="important" %}}
Every new AVM Terraform module **MUST** use AzAPI for every control-plane resource and supported data-plane operation. AzureRM is permitted only for a specific unsupported data-plane/non-ARM API operation under the narrow [TFFR3]({{% siteparam base %}}/spec/TFFR3) exception. The same rule applies to submodules, examples, end-to-end tests, Terraform tests, fixtures, and documentation snippets.

This guide **MUST** be used in conjunction with the [Terraform specifications]({{% siteparam base %}}/specs/tf/). All AVM modules must meet the requirements described in those specifications.
{{% /notice %}}

## Prerequisites

Fork contributors do not need an AVM access package. Contributors who need to create branches in `Azure/avm` must complete the [GitHub account and access prerequisites]({{% siteparam base %}}/contributing/terraform-monorepo/prerequisites/#upstream-contributor-access) for the appropriate FTE or non-FTE package.

Install [PowerShell 7.4 or later](https://learn.microsoft.com/powershell/scripting/install/installing-powershell), start `pwsh`, and follow the [prerequisites]({{% siteparam base %}}/contributing/terraform-monorepo/prerequisites/) to upgrade PSResourceGet and register Microsoft Artifact Registry (MAR). Then install the `Avm.Authoring` module:

```powershell
Install-PSResource -Name avm.authoring `
    -Repository MAR `
    -Scope CurrentUser
Import-Module Avm.Authoring
```

Run `avm` with no arguments to list the supported verbs, then verify the installed version and diagnose your local environment:

```powershell
avm
avm version
avm doctor
```

To update from MAR, repeat the install command with `-Reinstall`, then start a new PowerShell session; `avm upgrade` uses PowerShell Gallery. `Avm.Authoring` downloads, verifies, and caches Terraform, TFLint, terraform-docs, Conftest, and mapotf on demand. Docker or Podman is not required. You can inspect or manage the tool cache:

```powershell
avm tool list
avm tool which terraform
avm tool install terraform
avm doctor --install
```

## Overview

{{< mermaid zoom="false" >}}

---
config:
  nodeSpacing: 20
  rankSpacing: 20
  diagramPadding: 50
  padding: 5
  flowchart:
    wrappingWidth: 300
    padding: 5
  layout: elk
  elk:
    mergeEdges: true
    nodePlacementStrategy: LINEAR_SEGMENTS
---

flowchart TD
  Z("1 - Fork [optional]")
    click Z "#1-fork-optional"
  A(2 - Branch)
    click A "#2-branch"
  B(3 - Implement your code change)
    click B "#3-implement-your-code-change"
  C(4 - Run avm pre-commit)
    click C "#4-run-avm-pre-commit"
  C2(5 - Run pr-check and test tiers locally)
    click C2 "#5-run-pr-check-and-test-tiers-locally"
  D(6 - Raise or Update PR)
    click D "#6-raise-or-update-pr"
  E("7 - Approve and monitor CI tests [maintainer]")
    click E "#7-approve-and-monitor-ci-tests"
  F{Tests passing?}
  G(8 - Review and merge PR)
    click G "#8-review-and-merge-pr"
  H("9 - Release [maintainer]")
    click H "#9-release"
  Z --> A
  A --> B
  B --> C
  C --> C2
  C2 --> D
  D --> E
  E --> F
  F -->|no| B
  F -->|yes| G
  G --> H

{{< /mermaid >}}

---

## 1. Fork [optional]

{{% notice style="note" %}}
This step is only needed if you do **not** have write access to `Azure/avm`. Module owners and other approved upstream contributors can skip to [step 2](#2-branch).
{{% /notice %}}

A fork is your own copy of the repository under your GitHub account. It lets you make changes without needing write access to the upstream repo. Once your changes are ready, you raise a pull request from your fork back to `Azure/avm`.

{{< tabs groupid="fork-method" >}}

{{% tab title="GitHub UI" %}}

1. Navigate to [`Azure/avm`](https://github.com/Azure/avm).
1. Click the **Fork** button in the top right.
1. Select your GitHub account (or organization) as the destination.
1. Click **Create fork**.
1. Clone your fork locally:

    ```powershell
    git clone https://github.com/<your-username>/avm.git
    cd avm
    ```

Keep your fork in sync with the upstream repository before creating a new branch. You can do this from the GitHub UI by clicking **Sync fork** on your fork's main page, or locally:

```powershell
git remote add upstream https://github.com/Azure/avm.git
git fetch upstream
git checkout main
git merge upstream/main
```

{{% /tab %}}

{{% tab title="GitHub CLI" %}}

Use the [GitHub CLI](https://cli.github.com/) to fork and clone in one step. This automatically configures the `upstream` remote for you:

```powershell
gh repo fork Azure/avm --clone
cd avm
```

Verify the remotes are set up correctly:

```powershell
git remote -v
# origin    https://github.com/<your-username>/avm.git (fetch)
# upstream  https://github.com/Azure/avm.git (fetch)
```

{{% /tab %}}

{{< /tabs >}}

---

## 2. Branch

Create a branch from `main` to work on your changes:

```powershell
git checkout -b <your-branch-name>
```

If this is a **new module** and its folder does not exist yet, module owners should first request it by following [New Module Setup]({{% siteparam base %}}/contributing/terraform-monorepo/new-module/).

---

## 3. Implement your code change

Before writing code, review the [Terraform specifications]({{% siteparam base %}}/specs/tf/) and [composition guidelines]({{% siteparam base %}}/contributing/terraform-monorepo/composition/) to ensure your contribution complies with AVM's design principles. For a new module, confirm first that every control-plane resource and supported data-plane operation uses AzAPI. Any AzureRM block must satisfy and document the unsupported data-plane exception in [TFFR3]({{% siteparam base %}}/spec/TFFR3).

Run `avm` commands from inside the module folder: `tf/res/<family>/<module>`, `tf/ptn/<module>` or `tf/utl/<module>`. They default to the current folder, so do not run them from the `Azure/avm` root. See [Directory and File Structure]({{% siteparam base %}}/contributing/terraform-monorepo/composition/#directory-and-file-structure) for the files a module folder contains and the files that fail the module check.

### Initialize local metadata for a new submodule

The AVM core team creates a new module's folder and root `metadata.json`; see [New Module Setup]({{% siteparam base %}}/contributing/terraform-monorepo/new-module/).

For a new direct child under `modules/`, specify its approved path and inherit ownership from the root:

```powershell
avm init -Ecosystem terraform -ModuleType resource -Path './modules/<child-module>' -ChildModule
```

Run the command from the module folder. Use the approved `-ModuleType` for pattern or utility modules instead. With `-ChildModule`, the command is local-only. It prompts for missing required metadata in an interactive terminal (or accepts `-InputObject` for automation), creates the target directory if needed, and writes **only `metadata.json`**. It never overwrites an existing metadata file or creates Terraform source files, examples, or tests; add those yourself according to the [composition guidelines]({{% siteparam base %}}/contributing/terraform-monorepo/composition/). See the [metadata guide]({{% siteparam base %}}/contributing/module-metadata/) for required fields and child ownership.

Once you've made your changes, check `git status`, then stage, commit, and push them. Never commit `examples/*/.env` files; lifecycle hooks can write secrets to them, and the root `.gitignore` ignores them.

```powershell
git status
git add -A
git commit -m "feat: description of your change"
git push
```

### Lifecycle hooks

Some examples need setup work before Terraform runs — deploying prerequisites, generating a `terraform.tfvars`, or seeding a random prefix. AVM supports optional hook scripts for this:

Terraform configurations created for examples, end-to-end tests, tests, or fixtures are part of the module and **MUST** follow [TFFR3]({{% siteparam base %}}/spec/TFFR3). Use AzAPI for every supporting control-plane resource. AzureRM may be configured or exercised only when the test covers the module's documented unsupported data-plane operation; it must not be used to make setup more convenient.

| Hook | Location | Runs |
| --- | --- | --- |
| `pre.ps1` | `examples/<name>/` | before Terraform commands for the example during policy checks and e2e tests |
| `post.ps1` | `examples/<name>/` | after the example, including when its pre-hook or Terraform initialization fails |
| `tflint-pre.ps1` | `examples/<name>/` | after `terraform init`, before TFLint |
| `setup.ps1` | `tests/<tier>/` or `modules/<name>/tests/<tier>/` | before `terraform init` and `terraform test` for the target |

{{% notice style="warning" %}}
Hooks must be PowerShell. `Avm.Authoring` rejects per-example `pre.sh`, `post.sh`, and `tflint-pre.sh` files, plus `setup.sh` and `teardown.sh` files under `tests/<tier>/`, on presence alone:

```text
The terraform unit test engine runs PowerShell hooks only.
Refactor these shell hooks to '.ps1': tests/unit/setup.sh
```

There is no global setup or teardown hook. Put required setup and cleanup in idempotent per-example `pre.ps1` and `post.ps1` hooks.
{{% /notice %}}

Each hook runs in its own isolated `pwsh` subprocess, so environment variables it exports do **not** reach subsequent Terraform commands. An e2e `pre.ps1` can pass values by writing `KEY=VALUE` lines to `examples/<name>/.env`; the runner reads the file after the hook and passes the values to the example's Terraform subprocesses. A unit or integration `setup.ps1` uses a `.env` file at its target root: the module folder or `modules/<name>/`. For these test hooks, the `.env` file is two directories above `setup.ps1`, not beside it.

{{% notice style="warning" %}}
`.env` files can contain secrets. Never commit `examples/*/.env` or other `.env` files written by hooks; the root `.gitignore` ignores them. Check `git status` before running `git add`.
{{% /notice %}}

Because hooks are invoked from an isolated process, anchor paths on `$PSScriptRoot` rather than relying on the current working directory. Note also that PowerShell does not stop on a failed native command the way `set -e` does in bash — check `$LASTEXITCODE` after each Terraform call and `throw` so a failed hook surfaces immediately instead of later as a confusing downstream error.

---

## 4. Run avm pre-commit

Before raising a pull request, run pre-commit from the module folder:

```powershell
avm pre-commit
```

For Terraform modules, this command:

1. Validates the module and child metadata.
1. Applies deterministic fixes for AVM convention rules.
1. Runs mapotf transformations.
1. Formats Terraform files.
1. Regenerates each `README.md`.

The command intentionally updates the working tree. Review every change it makes, then commit and push again:

```powershell
git add -A
git commit -m "chore: pre-commit fixes"
git push
```

---

## 5. Run pr-check and test tiers locally

After committing the pre-commit changes, run the broader pull request checks:

```powershell
az login
avm pr-check
```

`avm pr-check` requires a clean Git working tree and Azure credentials because its Conftest policy checks create Terraform plans for the examples. It checks formatting, transformation and generated-file drift, then runs TFLint, Conftest policy checks, AVM convention checks, `terraform validate`, and documentation drift checks. It does **not** run the Terraform test tiers; those remain separate commands so failures are reported independently.

### Unit testing

AVM convention checks require a unit test fixture under `tests/unit`. Use [mocked providers](https://developer.hashicorp.com/terraform/language/tests/mocking) to keep unit tests fast and free of external dependencies:

```powershell
avm test unit
```

The command also runs unit test tiers found under direct `modules/<name>/` submodules.

### Integration testing

Integration tests under `tests/integration` deploy real resources and require Azure credentials:

```powershell
az login
avm test integration
```

The command also runs integration test tiers found under direct `modules/<name>/` submodules. A module without integration tests reports the tier as skipped rather than passed.

### Local e2e testing

Run the e2e test tier to deploy, check idempotency, and destroy resources for each example:

```powershell
az login
avm test e2e
```

This tier requires real Azure credentials. Azure CLI authentication is sufficient for local development; no environment variables or service principals are needed. To run one example while iterating:

```powershell
avm test e2e --example <name>
```

An example containing `.e2eignore` is excluded locally. Existing required examples cannot be ignored to bypass checks. The required set is `examples/defaults/` for every module class and `examples/waf-aligned/` for resource modules; `examples/waf-aligned/` is optional for pattern and utility modules. Apply failures caused by transient region, SKU capacity, or quota errors are destroyed and retried up to two times by default; use `-MaxRetry 0` to disable retries.

Local e2e testing is especially useful for fork contributors, since fork pull requests cannot run credentialed CI tests.

---

## 6. Raise or Update PR

{{% notice style="tip" %}}
**Raise your PR early** — don't wait until everything is perfect. An early PR lets you get validation and test feedback sooner. You can continue pushing commits to the same branch; fork contributions require the handoff below for authenticated tests.
{{% /notice %}}

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

1. Navigate to [`Azure/avm`](https://github.com/Azure/avm) on GitHub and click **New pull request**.
1. Set the **base repository** to `Azure/avm` and **base branch** to `main`.
1. Set your **head repository** and **compare branch** to your fork and branch.
1. Click **Create pull request**.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

1. Navigate to [`Azure/avm`](https://github.com/Azure/avm) on GitHub and click **New pull request**.
1. Set the **base branch** to `main` and the **compare branch** to your branch.
1. Click **Create pull request**.

{{% /tab %}}

{{< /tabs >}}

Every pull request needs:

1. **Title:** a conventional commit title, `<type>[(<scope>)][!]: <description>`, for example `fix: handle empty input`. `<type>` is one of `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style` or `test`. The scope is optional; add `!` for a breaking change.
1. **Release label:** a pull request that changes `tf/` needs exactly one `major`, `minor` or `patch` label, and that label applies to every module it changes. A pull request with no `tf/` changes must have none. Do not use `no-release`. The label sets the module's next version; see [step 9](#9-release). A metadata-only change also needs a label; use `patch`.
1. **E2E label:** a pull request that changes `tf/` needs `PR: Run Required E2E Tests` or `PR: Run All E2E Tests`. Every module has a required `examples/defaults/` example, so `Report check status` fails without one of these labels; see [step 7](#7-approve-and-monitor-ci-tests).
1. **Release notes (optional):** extra notes go in a final `# Additional Release Notes` section of the pull request body. That section is copied into the module's release notes.

The release reads each merged pull request's label, title and `# Additional Release Notes` when it runs, not when the pull request merges. Keep exactly one release label on a merged pull request. To change its bump before the module is released, change the label on the merged pull request. Do not edit these between approving and running a release.

---

## 7. Approve and monitor CI tests

PR validation and applicable unit and integration tests run automatically for every changed module. E2E tests run when a label requests them. Authenticated checks and E2E tests run in the shared `avm-validation` environment using OpenID Connect. The AVM core team sets up each module's test identity when the module is created or moves to `Azure/avm`, so contributors do not create identities or secrets.

For Azure Local examples, see [Azure Local module testing]({{% siteparam base %}}/contributing/azure-local/).

Open a PR early and use these checks while iterating. When the contribution is ready for deployment tests, add an E2E label; delaying those tests avoids unnecessary cloud costs and runtime.

### What CI runs

The `.Module - PR Check` workflow keeps validation and test tiers in separate jobs for each changed module so a failure produces an actionable signal:

- **PR validation** — runs the equivalent of `avm pr-check`: generated-file drift checks, Terraform formatting, mapotf transformations, TFLint, Conftest policy checks, AVM convention checks, `terraform validate`, and documentation checks.
- **Unit tests** — runs `avm test unit`.
- **Integration tests** — runs `avm test integration` when the module has integration tests.
- **End-to-end tests** — when selected by a label, tests each selected example independently with the equivalent of `avm test e2e --example <name>`.

Add one of these labels to run E2E tests:

- `PR: Run Required E2E Tests` runs the applicable required examples for the module class. Resource modules require both `defaults` and `waf-aligned`; pattern and utility modules require `defaults` only.
- `PR: Run All E2E Tests` runs the applicable required examples and all optional examples.

When a module has required examples, its check fails until one of these labels is added. Each e2e job deploys the example, checks idempotency with `terraform plan`, and destroys the resources. Optional examples containing `.e2eignore` are excluded; existing required examples cannot be ignored to bypass checks. A missing required example produces a warning but does not yet fail the check.

`Report check status` summarizes every changed module's checks and is a required merge check. Maintainers can also run `.Module - PR Check` manually for one or more module paths.

### Reruns

For pull requests from a branch in `Azure/avm`, adding or removing an E2E label reruns `.Module - PR Check` automatically. This rerun can fail; if it does, re-run `.Module - PR Check` manually from the Actions tab.

### If tests fail

Go back to step 3 — fix the issue, run `avm pre-commit` again, and push your changes. CI tests re-run on the same PR; keep the E2E label on it to run E2E tests again. For a fork, follow the handoff below.

### Running e2e for external contributions

Fork PRs run `avm pr-check` without Azure credentials, then the module check fails with `Fork checks cannot run authenticated validation. Move the change to a branch in Azure/avm.` A label does not give a fork PR credentials.

An authorized FTE must perform this handoff so a follow-up PR from a branch in `Azure/avm` can run authenticated tests and satisfy the merge checks. Immediately before the handoff, the FTE must review the source code, dependencies and workflow changes for security at the exact current PR head. Review the new head again if it changes. Ensure the GitHub CLI (`gh`) is authenticated as an authorized FTE, then run:

```powershell
avm release-branch `
  --repository Azure/avm `
  --pull-request <number>
```

The command cannot verify which commit was reviewed. It captures the current head and stops if it changes during the handoff. It creates a release branch from `main`, retargets and merges the fork PR into that branch, then opens a follow-up PR from the release branch to `main`. Add the release label and an E2E label to the follow-up PR. Restrict write access to the release branch and review any later changes before E2E testing or merging the follow-up PR. Use `--whatif` to preview without making changes. The command stops rather than bypassing repository protections. The follow-up PR still goes through normal review and CI checks.

If the handoff itself fails, inspect the fork PR and release branch before recovering manually; do not blindly rerun it. If E2E tests fail after a successful handoff, the original fork PR has been merged. Open a new fork PR containing the original changes and fixes, review its current head, and perform a new handoff.

### Dependabot pull requests

1. Dependabot opens weekly Terraform dependency updates for each module. `.Platform - Dependabot Pre-Commit` pushes the `avm pre-commit` fixes. The workflows for that push may wait for a maintainer to approve them.
1. A maintainer adds the release label and an E2E label. If the automatic rerun fails, re-run `.Module - PR Check` manually.

---

## 8. Review and merge PR

{{% notice style="important" %}}
`main` only accepts a merge when:

1. `Report check status` passes.
1. `Release labels / Validate release labels` passes.
1. The pull request has one approval, and code-owner review where `CODEOWNERS` applies.
1. Someone other than the last pusher has approved the latest push. Approvals are dismissed when new commits are pushed.
1. All review threads are resolved.
{{% /notice %}}

The `Status: Do Not Merge :no_entry:` label fails the `.Platform - Check Labels` check. That check is not required for merging, so reviewers must not merge while the label is on.

### Finding an approver

1. **Module owners are requested automatically.** The scheduled `Repos: PR Routing` workflow requests reviews from the module's `owners` in `metadata.json`, about every 15 minutes. `CODEOWNERS` only covers the repository root files and `.github/`.
1. **If no module owner is available**, fall back to the AVM core team:
    - Assign the `@Azure/azure-verified-modules-engineering-owners` GitHub team as a reviewer on the PR.

{{% include file="/static/includes/PR-approval-guidance.md" %}}

{{< tabs groupid="persona" >}}

{{% tab title="External Contributor" %}}

- Address any review comments and push updates to your branch.
- Request a re-review once changes are made.
- A maintainer will merge the PR once approved and tests pass.

{{% /tab %}}

{{% tab title="Module Owner" %}}

For a brand new module being published for the first time, get the module reviewed by the AVM core team by following the [AVM Review Process]({{% siteparam base %}}/contributing/terraform-monorepo/review/) before merging.

### Owner responsibilities

- Keep the root `metadata.json` up to date, including every approved owner, through the [metadata review process]({{% siteparam base %}}/contributing/module-metadata/). Complete owner access approval separately.
- Watch PR and issue activity for your module and respond in a timely manner as per [SNFR11]({{% siteparam base %}}/spec/SNFR11).
- Familiarize yourself with [Team Definitions & RACI]({{% siteparam base %}}/specs/shared/team-definitions/#module-owners) and [TF Issue Triage]({{% siteparam base %}}/help-support/issue-triage/).

{{% /tab %}}

{{< /tabs >}}

---

## 9. Release

{{% notice style="note" %}}
This step is performed by a **maintainer**. Merging does not release a module. A metadata-only change runs the full checks and ships with the module's next release; a release run without `modulePath` releases it on its own.
{{% /notice %}}

A maintainer runs the `.Module - Release` workflow from `main`; a run dispatched from any other branch fails. Its inputs are:

1. `modulePath`: one or more exact module paths, separated by commas or new lines. Leave it blank to release every module with pending changes; this requires approval.
1. `targetCommit`: optional full SHA of the current `main` commit. Leave it blank to use the dispatched commit.
1. `dryRun`: optional. Previews the release in the run summary without creating tags or GitHub Releases, and needs no approval.
1. `authoringSource` and `authoringRef`: where to get `Avm.Authoring`. Keep the defaults.

With `modulePath` set, the release starts straight away. With `modulePath` blank, the run first shows a summary of each module's current and next version, tag, bump and the pull requests driving it. It then waits for an engineering owner to approve it in the `publish-approval` environment, and releases exactly that selection. The run fails if `main` has moved since it was dispatched; run it again.

For each selected module:

1. A module is released only if its folder has a net change since its previous tag.
1. The version bump is the highest label (`major` > `minor` > `patch`) across the merged pull requests that touched the module since that tag. For example, a `minor` and a `patch` release as `minor`. A module's first release starts from `0.0.0`, so a `minor` label releases `0.1.0`.
1. On `0.x`, `major` releases as `minor`, and the pull request is listed under **Breaking changes**. The workflow cannot release a module whose newest tag is `1.0.0` or later: with `modulePath` set the run fails, and without it the module is skipped. If your module is already at `1.0.0` or later, the AVM core team creates the release.
1. The workflow creates an annotated tag such as `tf/utl/network-ip-addresses/0.3.1` and a GitHub Release in `Azure/avm`. Each new release becomes the repository's latest release.

For example, after [Azure/avm#23](https://github.com/Azure/avm/pull/23) merged with a `patch` label, `tf/utl/network-ip-addresses` was released from `0.3.0` to `0.3.1`.

### Publishing to the Terraform Registry

The `Repos: Terraform Publish` workflow in the AVM tools repository then publishes each version to the module's `Azure/terraform-<provider>-avm-*` publishing repository. No action is needed from the module owner.

1. It runs hourly at 17 minutes past the hour (UTC) for tags from the last seven days, and daily at 02:43 UTC as a backfill. Both schedules are best effort, and maintainers can also run it manually.
1. It fast-forwards the publishing repository's default branch with a `Publish vX.Y.Z` commit, creates the `vX.Y.Z` tag, then creates the release. The Terraform Registry picks up the new tag from there.
1. It then polls the Terraform Registry API for up to five minutes. If the version isn't listed in that time, it logs a warning and leaves the published version in place.

### First module publish

For a brand new module, contact the AVM core team to request initial publication to the Terraform Registry. Subsequent releases are published automatically.

---

## Common mistakes to avoid

- Do not hand-edit generated `README.md` files; put custom text in `README.notes.md` and run `avm pre-commit`.
- Do not add files that fail the module check; see [Directory and File Structure]({{% siteparam base %}}/contributing/terraform-monorepo/composition/#directory-and-file-structure).
- Do not commit `.terraform.lock.hcl` or `terraform.tfvars` files — they are excluded by the repository `.gitignore`.
- Do not commit `.env` files created by lifecycle hooks.
- Do not add shell (`.sh`) lifecycle hooks — see [Lifecycle hooks](#lifecycle-hooks).
- Do not open pull requests or issues in the `Azure/terraform-<provider>-avm-*` publishing repositories.
