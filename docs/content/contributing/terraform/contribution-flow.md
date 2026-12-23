---
title: Terraform Contribution Flow
linktitle: Contribution Flow
description: Contribution flow for Azure Verified Modules (AVM) Terraform modules — for module owners and contributors with or without upstream access.
weight: 2
---

This guide covers the end-to-end contribution flow for AVM Terraform modules.
Whether you are a **module owner**, an approved upstream contributor, or an external contributor working from a fork, the core workflow is the same — the key differences are called out using tabs below.

{{% notice style="important" %}}
Every new AVM Terraform module **MUST** use AzAPI for every control-plane resource and supported data-plane operation. AzureRM is permitted only for a specific unsupported data-plane/non-ARM API operation under the narrow [TFFR3]({{% siteparam base %}}/spec/TFFR3) exception. The same rule applies to submodules, examples, end-to-end tests, Terraform tests, fixtures, and documentation snippets.

This guide **MUST** be used in conjunction with the [Terraform specifications]({{% siteparam base %}}/specs/tf/). All AVM modules must meet the requirements described in those specifications.
{{% /notice %}}

## Prerequisites

Fork contributors do not need an AVM access package. Contributors who need upstream repository access must complete the [GitHub account and access prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/#upstream-contributor-access) for the appropriate FTE or non-FTE package.

Install [PowerShell 7.4 or later](https://learn.microsoft.com/powershell/scripting/install/installing-powershell), start `pwsh`, and follow the [prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/) to upgrade PSResourceGet and register Microsoft Artifact Registry (MAR). Then install the `Avm.Authoring` module:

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

To update from MAR, repeat the install command with `-Reinstall`, then start a new PowerShell session; `avm update` still uses PowerShell Gallery. `Avm.Authoring` downloads, verifies, and caches Terraform, TFLint, terraform-docs, Conftest, and mapotf on demand. Docker or Podman is not required. You can inspect or manage the tool cache:

```powershell
avm tool list
avm tool which terraform
avm tool install terraform
avm doctor --install
```

{{% notice style="warning" %}}
The local `Avm.Authoring` migration and the centrally managed CI workflow rollout are separate changes. The CI guidance below applies after the updated workflow is rolled out. Do not pre-emptively rename required checks; use the exact `Report check status` context reported by the updated workflow.
{{% /notice %}}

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
  H(9 - Cut a release)
    click H "#9-cut-a-release"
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
This step is only needed if you do **not** have write access to the module repository. Module owners and other approved upstream contributors can skip to [step 2](#2-branch).
{{% /notice %}}

A fork is your own copy of the repository under your GitHub account. It lets you make changes without needing write access to the upstream repo. Once your changes are ready, you raise a pull request from your fork back to the original repository.

{{< tabs groupid="fork-method" >}}

{{% tab title="GitHub UI" %}}

1. Navigate to the module repository in the [`Azure`](https://github.com/Azure) GitHub organization.
2. Click the **Fork** button in the top right.
3. Select your GitHub account (or organization) as the destination.
4. Click **Create fork**.
5. Clone your fork locally:

    ```powershell
    git clone https://github.com/<your-username>/terraform-azure-avm-res-<rp>-<modulename>.git
    cd terraform-azure-avm-res-<rp>-<modulename>
    ```

Keep your fork in sync with the upstream repository before creating a new branch. You can do this from the GitHub UI by clicking **Sync fork** on your fork's main page, or locally:

```powershell
git remote add upstream https://github.com/Azure/terraform-azure-avm-res-<rp>-<modulename>.git
git fetch upstream
git checkout main
git merge upstream/main
```

{{% /tab %}}

{{% tab title="GitHub CLI" %}}

Use the [GitHub CLI](https://cli.github.com/) to fork and clone in one step. This automatically configures the `upstream` remote for you:

```powershell
gh repo fork Azure/terraform-azure-avm-res-<rp>-<modulename> --clone
cd terraform-azure-avm-res-<rp>-<modulename>
```

Verify the remotes are set up correctly:

```powershell
git remote -v
# origin    https://github.com/<your-username>/terraform-azure-avm-res-<rp>-<modulename>.git (fetch)
# upstream  https://github.com/Azure/terraform-azure-avm-res-<rp>-<modulename>.git (fetch)
```

{{% /tab %}}

{{< /tabs >}}

---

## 2. Branch

Create a branch from `main` to work on your changes:

```powershell
git checkout -b <your-branch-name>
```

If this is a **new module** and the repository does not exist yet, module owners should first request its creation by following [Repository Setup]({{% siteparam base %}}/contributing/terraform/repository-setup/).

{{% notice style="note" %}}
If the module repository does not exist yet, check the [Terraform Resource Modules index]({{% siteparam base %}}/indexes/terraform/tf-resource-modules/) for the module owner's contact details (`PrimaryModuleOwnerGHHandle` column).
{{% /notice %}}

---

## 3. Implement your code change

Before writing code, review the [Terraform specifications]({{% siteparam base %}}/specs/tf/) and [composition guidelines]({{% siteparam base %}}/contributing/terraform/composition/) to ensure your contribution complies with AVM's design principles. For a new module, confirm first that every control-plane resource and supported data-plane operation uses AzAPI. Any AzureRM block must satisfy and document the unsupported data-plane exception in [TFFR3]({{% siteparam base %}}/spec/TFFR3).

### Initialize local metadata for a new module

For a root module, the AVM engineering team creates the GitHub repository and its root `metadata.json`. Module owners should [request repository creation]({{% siteparam base %}}/contributing/terraform/repository-setup/).

For a new direct child under `modules/`, specify its approved path and inherit ownership from the root:

```powershell
avm init -Ecosystem terraform -ModuleType resource -Path './modules/<child-module>' -ChildModule
```

Use the approved `-ModuleType` for pattern or utility modules instead. With `-ChildModule`, the command is local-only. It prompts for missing required metadata in an interactive terminal (or accepts `-InputObject` for automation), creates the target directory if needed, and writes **only `metadata.json`**. It never overwrites an existing metadata file or creates Terraform source files, examples, or tests; add those yourself according to the [composition guidelines]({{% siteparam base %}}/contributing/terraform/composition/). See the [metadata guide]({{% siteparam base %}}/contributing/module-metadata/) for required fields and child ownership.

Once you've made your changes, stage, commit, and push them:

```powershell
git add -A
git commit -m "feat: description of your change"
git push
```

### Lifecycle hooks

Some examples need setup work before Terraform runs — deploying prerequisites, generating a `terraform.tfvars`, or seeding a random prefix. AVM supports optional hook scripts for this:

Terraform configurations created for examples, end-to-end tests, tests, or fixtures are part of the module repository and **MUST** follow [TFFR3]({{% siteparam base %}}/spec/TFFR3). Use AzAPI for every supporting control-plane resource. AzureRM may be configured or exercised only when the test covers the module's documented unsupported data-plane operation; it must not be used to make setup more convenient.

| Hook | Location | Runs |
| --- | --- | --- |
| `pre.ps1` | `examples/<name>/` | before Terraform commands for the example during policy checks and e2e tests |
| `post.ps1` | `examples/<name>/` | after the example, including when its pre-hook or Terraform initialization fails |
| `tflint-pre.ps1` | `examples/<name>/` | after `terraform init`, before TFLint |
| `setup.ps1` | `tests/<tier>/` or `modules/<name>/tests/<tier>/` | before `terraform init` and `terraform test` for the target |

{{% notice style="warning" %}}
Hooks must be PowerShell. `Avm.Authoring` rejects per-example `pre.sh`, `post.sh`, and `tflint-pre.sh` files, plus `setup.sh` and `teardown.sh` files under `tests/<tier>/`, on presence alone. Adding a `.ps1` while leaving the corresponding `.sh` in place still fails before Terraform runs:

```text
The terraform unit test engine runs PowerShell hooks only.
Refactor these shell hooks to '.ps1': tests/unit/setup.sh
```

Legacy root-level `examples/setup.sh` and `examples/teardown.sh` files are different: `Avm.Authoring` does not execute or reject them, and there is no global PowerShell equivalent. Move required logic into idempotent per-example `pre.ps1` and `post.ps1` hooks. Coordinate removal of legacy global hooks with the repository's centrally managed CI workflow migration.
{{% /notice %}}

Each hook runs in its own isolated `pwsh` subprocess, so environment variables it exports do **not** reach subsequent Terraform commands. An e2e `pre.ps1` can pass values by writing `KEY=VALUE` lines to `examples/<name>/.env`; the runner reads the file after the hook and passes the values to the example's Terraform subprocesses. A unit or integration `setup.ps1` uses a `.env` file at its target root: the repository root or `modules/<name>/`. For these test hooks, the `.env` file is two directories above `setup.ps1`, not beside it.

Because hooks are invoked from an isolated process, anchor paths on `$PSScriptRoot` rather than relying on the current working directory. Note also that PowerShell does not stop on a failed native command the way `set -e` does in bash — check `$LASTEXITCODE` after each Terraform call and `throw` so a failed hook surfaces immediately instead of later as a confusing downstream error.

---

## 4. Run avm pre-commit

Before raising a pull request, run pre-commit to update your files:

```powershell
avm pre-commit
```

For Terraform modules, this command:

1. Synchronizes the centrally governed [managed files](https://github.com/Azure/azure-verified-modules-managed-files), which can add, update, or remove files.
2. Applies deterministic fixes for AVM convention rules.
3. Runs mapotf transformations.
4. Formats Terraform files.
5. Regenerates documentation.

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

`avm pr-check` requires a clean Git working tree and Azure credentials because its Conftest policy checks create Terraform plans for the examples. It checks managed-file, formatting, and transformation drift, then runs TFLint, Conftest policy checks, AVM convention checks, `terraform validate`, and documentation drift checks. It does **not** run the Terraform test tiers; those remain separate commands so failures are reported independently.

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

The command also runs integration test tiers found under direct `modules/<name>/` submodules. A repository without integration tests reports the tier as skipped rather than passed.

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

An example containing `.e2eignore` is excluded locally. Existing required examples cannot be ignored to bypass checks. The required set is `examples/defaults/` for every module class and `examples/waf-aligned/` for resource modules; `examples/waf-aligned/` is optional for pattern and utility modules. The legacy `examples/default/` spelling remains migration-compatible, but new modules must use `examples/defaults/`. Apply failures caused by transient region, SKU capacity, or quota errors are destroyed and retried up to two times by default; use `-MaxRetry 0` to disable retries.

Local e2e testing is especially useful for fork contributors, since only authorized repository maintainers can approve credentialed CI e2e runs.

---

## 6. Raise or Update PR

{{% notice style="tip" %}}
**Raise your PR early** — don't wait until everything is perfect. An early PR lets you get validation and test feedback sooner. You can continue pushing commits to the same branch; fork contributions require the handoff below for authenticated e2e testing.
{{% /notice %}}

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

1. Navigate to the upstream repository on GitHub and click **New pull request**.
2. Set the **base repository** to the upstream AVM repo and **base branch** to `main`.
3. Set your **head repository** and **compare branch** to your fork and branch.
4. Click **Create pull request**.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

1. Navigate to the repository on GitHub and click **New pull request**.
2. Set the **base branch** to `main` and the **compare branch** to your branch.
3. Click **Create pull request**.

{{% /tab %}}

{{< /tabs >}}

---

## 7. Approve and monitor CI tests

{{% notice style="note" %}}
Coordinate credentialed CI runs with an authorized maintainer. Unit tests do not require Azure credentials, but fork contributors should still run `avm pr-check` and all applicable test tiers locally before this step.
{{% /notice %}}

PR validation and applicable unit and integration tests run automatically. Automatic PR e2e tests require a label on a same-repository PR. A centrally managed Azure test subscription is provided for credentialed jobs, so contributors do not configure CI credentials themselves.

For Azure Local examples, see [Azure Local module testing]({{% siteparam base %}}/contributing/azure-local/).

Open a PR early and use these checks while iterating. When the contribution is ready for deployment tests, request an e2e label; delaying those tests avoids unnecessary cloud costs and runtime.

### What CI runs

The centrally managed workflow keeps validation and test tiers in separate jobs so a failure produces an actionable signal:

- **PR validation** — runs the equivalent of `avm pr-check`: managed-file and generated-file drift checks, Terraform formatting, mapotf transformations, TFLint, Conftest policy checks, AVM convention checks, `terraform validate`, and documentation checks.
- **Unit tests** — runs `avm test unit`.
- **Integration tests** — runs `avm test integration` when the repository has integration tests.
- **End-to-end tests** — when selected by a label, tests each selected example independently with the equivalent of `avm test e2e --example <name>`.

An authorized maintainer must apply at least one of these labels to a same-repository PR:

- `PR: Run Required E2E Tests` runs the applicable required examples for the module class. Resource modules require both `defaults` and `waf-aligned`; pattern and utility modules require `defaults` only. The legacy `default` spelling is accepted only for migration compatibility.
- `PR: Run All E2E Tests` runs the applicable required examples and all optional examples.

Each e2e job deploys the example, checks idempotency with `terraform plan`, and destroys the resources. Optional examples containing `.e2eignore` are excluded; existing required examples cannot be ignored to bypass checks. Missing required examples produce a warning, and that warning is distinct from the existing e2e merge gate.

The current workflow executes present `default`/`defaults` baseline examples and `waf-aligned`. Updated class-aware behavior that makes WAF optional for pattern and utility modules depends on the Tools workflow rollout. Until it is available, do not infer that a workflow label or warning proves this policy is already implemented.

Every selected example must pass the single `Report check status` merge gate. Manual dispatch is a separate operator path; merge queues are not supported.

### If tests fail

Go back to step 3 — fix the issue, run `avm pre-commit` again, and push your changes. Applicable CI tests re-run on the same PR; automatic e2e execution requires a label to remain on it. For a fork, follow the handoff recovery guidance below.

### Running e2e for external contributions

Fork PRs cannot access upstream credentials; a label does not grant them access. An authorized FTE must perform this handoff so the same-repository follow-up PR can run authenticated e2e tests and satisfy the merge gate. Immediately before the handoff, the FTE must review the source code, dependencies and workflow changes for security at the exact current PR head. Review the new head again if it changes. Ensure the GitHub CLI (`gh`) is authenticated as an authorized FTE with access to the upstream repository, then run the shared `Avm.Authoring` command:

```powershell
avm release-branch `
  --repository <owner>/<terraform-module-repository> `
  --pull-request 123
```

The command cannot verify which commit was reviewed. It captures the current head and stops if it changes during the handoff. It creates a release branch from `main`, retargets and merges the fork PR into that branch, then opens a follow-up PR from the release branch to `main`. An authorized maintainer must apply one of the e2e labels to that follow-up PR. Restrict write access to the release branch and review any later changes before E2E testing or merging the follow-up PR. The FTE's invocation runs the handoff; no separate confirmation prompt is required. Use `--whatif` to preview without making changes. The command stops rather than bypassing repository protections. The follow-up PR still goes through the repository's normal review and CI gates.

If the handoff itself fails, inspect the fork PR and release branch before recovering manually; do not blindly rerun it. If E2E tests fail after a successful handoff, the original fork PR has been merged. Open a new fork PR containing the original changes and fixes, review its current head, and perform a new handoff. Inspect the existing follow-up PR and release branch before proceeding.

### Running e2e for your own contributions

For your own same-repository PRs, apply the appropriate label and monitor the selected tests and `Report check status` gate.

---

## 8. Review and merge PR

{{% notice style="important" %}}
PR approvals are **enforced** on all AVM Terraform module repositories. A PR cannot be merged until it has been approved by an authorized repository reviewer.
{{% /notice %}}

### Finding an approver

1. **First port of call — find a module owner.** Look up an active owner for the module in the [Terraform module indexes]({{% siteparam base %}}/indexes/terraform/) and request a review from them directly. This is the fastest path to approval.
2. **If no module owner is available**, fall back to the AVM core team:
    - Assign the `@Azure/azure-verified-modules-engineering-owners` GitHub team as a reviewer on the PR.

{{% include file="/static/includes/PR-approval-guidance.md" %}}

{{< tabs groupid="persona" >}}

{{% tab title="External Contributor" %}}

- Address any review comments and push updates to your branch.
- Request a re-review once changes are made.
- The module owner will merge the PR once approved and tests pass.

{{% /tab %}}

{{% tab title="Module Owner" %}}

For a brand new module being published for the first time, get the module reviewed by the AVM Core team by following the [AVM Review Process]({{% siteparam base %}}/contributing/terraform/review/) before merging.

### Owner responsibilities

- Keep the root `metadata.json` up to date, including every approved owner, through the [metadata review process]({{% siteparam base %}}/contributing/module-metadata/). Complete owner access approval separately.
- Watch PR and issue activity for your module and respond in a timely manner as per [SNFR11]({{% siteparam base %}}/spec/SNFR11).
- Familiarize yourself with [Team Definitions & RACI]({{% siteparam base %}}/specs/shared/team-definitions/#module-owners) and [TF Issue Triage]({{% siteparam base %}}/help-support/issue-triage/).

{{% /tab %}}

{{< /tabs >}}

---

## 9. Cut a release

{{% notice style="note" %}}
This step is performed by the **module owner** only. Skip it for metadata-only changes: updates to `metadata.json` must not trigger a module release. See the [metadata maintenance process]({{% siteparam base %}}/contributing/module-metadata/).
{{% /notice %}}

After the PR is merged to `main`, create a release via [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository):

1. Go to the **Releases** tab and click **Draft a new release**.
2. Set **Target** to the `main` branch.
3. Type a new tag (e.g. `v0.1.0` for first publish, or increment for subsequent releases). **Tags MUST include the `v` prefix.**
4. Use **Generate release notes** and credit external contributors.
5. Click **Publish release**.

### First module publish

For a brand new module, contact the AVM core team (e.g. via the [AVM - Module Triage](https://github.com/orgs/Azure/projects/529) project) to request initial publication to the HashiCorp Registry. Subsequent releases are published automatically.

{{% notice style="important" %}}
Continue publishing in the `v0.x.y` range (e.g., `v0.1.0`, `v0.1.1`, `v0.2.0`) until the AVM team notifies you that `v1.0.0` is allowed.
{{% /notice %}}

---

## Common mistakes to avoid

- Search and update `TODO` comments that come from the template — remove them once addressed.
- Do not commit `terraform.lock.hcl` — it is excluded by `.gitignore`.
- Update `_header.md` and `SUPPORT.md`.
- Do not commit `terraform.tfvars` files.
- Do not commit `.env` files created by lifecycle hooks.
- Do not add shell (`.sh`) lifecycle hooks — see [Lifecycle hooks](#lifecycle-hooks).
