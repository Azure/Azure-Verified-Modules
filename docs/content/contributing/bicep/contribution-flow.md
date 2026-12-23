---
title: Bicep Contribution Flow
linktitle: Contribution Flow
description: Contribution flow for AVM Bicep modules, for module owners and contributors with or without upstream access.
weight: 2
aliases:
  - /contributing/bicep/bicep-contribution-flow/
  - /contributing/bicep/bicep-contribution-flow/enable-or-disable-workflows/
  - /contributing/bicep/bicep-contribution-flow/generate-bicep-module-files/
  - /contributing/bicep/bicep-contribution-flow/validate-bicep-module-locally/
---

This guide covers the end-to-end contribution flow for AVM Bicep modules. Whether you are a **module owner**, an approved upstream contributor, or an external contributor working from a fork, the core workflow is the same; the key differences are called out using tabs below.

{{% notice style="tip" title="Video Walkthrough Available" icon="lightbulb" %}}

If you are a more visual learner, you can watch the AVM Bicep Contribution Walkthrough Video below for a step-by-step guide.

<div style="width:70%; margin: 0 auto;">
<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
<iframe src="https://www.youtube-nocookie.com/embed/x7lzX6T7TA0" title="AVM Bicep Contribution Walkthrough Video (Updated November 2026)" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
</div>

*[AVM Bicep Contribution Walkthrough Video (Updated November 2026)](https://www.youtube.com/watch?v=x7lzX6T7TA0)*

{{% /notice %}}

## Prerequisites

Follow the [Bicep prerequisites]({{% siteparam base %}}/contributing/bicep/prerequisites/) to install Git, PowerShell, and `Avm.Authoring`. Review the [Bicep specifications]({{% siteparam base %}}/specs/bcp/) and [composition guidance]({{% siteparam base %}}/contributing/bicep/composition/).

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

External contributors without upstream write access can contribute from a fork. You do not need the AVM access package or to configure GitHub Actions, Azure credentials, or secrets in your fork for upstream PR checks.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

Module owners and other contributors with approved upstream access contribute through branches in the [Bicep registry repository](https://github.com/Azure/bicep-registry-modules), not forks. Complete the [account and access prerequisites]({{% siteparam base %}}/contributing/bicep/prerequisites/#upstream-contributor-access) for the appropriate access package. Module owner status remains limited to Microsoft FTEs.

{{% /tab %}}

{{< /tabs >}}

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
  H(9 - Automated release)
    click H "#9-automated-release"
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

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

Fork [Azure/bicep-registry-modules](https://github.com/Azure/bicep-registry-modules) on GitHub and clone your fork, or use the GitHub CLI:

```powershell
gh repo fork Azure/bicep-registry-modules --clone
cd bicep-registry-modules
```

Keep your fork synchronized with upstream `main` before creating a branch.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

Skip this step and clone the upstream repository:

```powershell
git clone https://github.com/Azure/bicep-registry-modules.git
cd bicep-registry-modules
```

{{% /tab %}}

{{< /tabs >}}

## 2. Branch

Create a branch from the latest upstream `main` in your upstream checkout or synchronized fork:

```powershell
git checkout -b <your-branch-name>
```

## 3. Implement your code change

Follow the [composition guidance]({{% siteparam base %}}/contributing/bicep/composition/) and update the module's source, changelog, and applicable tests. A new module requires an [approved proposal](https://aka.ms/AVM/ModuleProposals) before work starts.

### Initialize a new module once

For an approved resource module, run this from the repository root, replacing the path with the approved module path:

```powershell
$modulePath = 'avm/res/<provider>/<module>'
avm init `
  -Ecosystem bicep `
  -ModuleType resource `
  -Path $modulePath
```

Use the approved module type for a pattern or utility module. The command prompts for missing approved metadata in an interactive terminal and scaffolds missing source, metadata, version, changelog, and test files without overwriting existing files. For unattended use, provide required metadata with `-InputObject`. For an approved proposal without source, use the [metadata-only process]({{% siteparam base %}}/contributing/module-metadata/#create-only-metadata-for-an-approved-bicep-proposal).

To initialize a child, set `$childPath` to its approved path and run:

```powershell
$childPath = 'avm/res/<provider>/<module>/<child>'
avm init `
  -Ecosystem bicep `
  -ModuleType resource `
  -Path $childPath `
  -ChildModule
```

Children inherit root ownership; see the [metadata rules]({{% siteparam base %}}/contributing/module-metadata/) and [child publishing guide]({{% siteparam base %}}/contributing/bicep/child-module-publishing/).

## 4. Run avm pre-commit

Run the AVM commands in steps 4–5 from the module directory. AVM infers the ecosystem and module path from the current location; use explicit targeting options only to work on a different module.

### Update generated files after editing

#### Add custom Notes to generated READMEs

Create a `README.notes.md` file in the module directory for custom Notes. Put only the note text in the sidecar, without a heading; the generator adds the heading. For child modules, create a separate sidecar in each child module directory. Commit each sidecar with the module changes and keep any referenced images in the module's `src` directory.

```powershell
avm pre-commit
```

This validates metadata, formats and checks Bicep, compiles `main.json`, and generates `README.md` for the module and its children. Review and commit the changes, and rerun after subsequent edits. Do not run it on a metadata-only proposal before its source exists.

<span id="5-run-checks-and-tests-locally"></span>

## 5. Run pr-check and test tiers locally

After committing generated changes, run the PR checks with a clean working tree:

```powershell
avm pr-check
```

`avm pr-check` validates the module and checks generated-file drift; it does not replace the shared PR checks or run deployment tests.

The following test tiers are optional local checks and run separately from `avm pr-check`.

### Unit testing

Run authored Pester unit tests, including child modules:

```powershell
avm test unit -Recurse
```

A missing unit suite is reported as skipped, not passed.

### Local e2e testing

To list available deployment tests without Azure access:

```powershell
avm test e2e -Recurse -List
```

To run deployment tests locally, sign in to Azure PowerShell and Azure CLI with the same account, tenant, cloud, and subscription. The command uses Azure CLI to deploy and validate Bicep templates and checks that its identity matches the Azure PowerShell context. The subscription and tenant default to the active Azure PowerShell context; pass `-SubscriptionId` and `-TenantId` only when selecting a different target.

The runner appends a unique run ID to the resource group prefix to isolate each test's resources and cleanup scope. The default prefix is `avmtest`; set `-ResourceGroupPrefix` only when you need a custom prefix.

Resource locations are selected automatically from eligible regions. The deployment metadata location is also selected automatically and remains fixed across regional retries; set `-Location` only to override it.

```powershell
avm test e2e -Recurse
```

Deployment tests can create, update, and remove Azure resources, incur costs, and register required providers or features. Additional inputs depend on the test and deployment scope; see the [e2e command reference](https://github.com/Azure/azure-verified-modules-tools/blob/main/docs/reference/Invoke-AvmTestE2e.md).

### Run e2e tests in your fork

Prefer the local commands above. For long-running tests, external contributors can instead manually run the PR check workflow in their fork against an authorized Azure test subscription. This is separate from the upstream PR checks and does not satisfy the upstream merge gate.

{{% expand title="Set up and run the fork workflow" expanded="false" %}}

1. Synchronize your fork with upstream `main`, enable GitHub Actions in the fork, and push the changes to test. Ensure the PR check workflow is present on the fork's default branch.
1. Sign in to `gh` and `az`, then select your authorized Azure test subscription before running the PowerShell script below:

    ```powershell
    az account set --subscription '<test-subscription-name-or-id>'
    ```

    Replace the script placeholders with your fork, a new identity name, and an Azure region. You need repository administration and permission to create a resource group, a user-assigned managed identity (UAMI), its federated credential, and a subscription role assignment.

    The script creates or reuses a resource group named `<identity-name>-rg`, an `avm-validation` environment, a UAMI with [GitHub OIDC federation](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-azure), and a `Contributor` assignment on the entire test subscription. The environment gives manually dispatched workflows in your fork access to Azure, so only run workflow code you trust. It writes the three `ARM_*_OVERRIDE` repository variables. Contributor can modify and delete resources throughout that subscription. Use a dedicated test subscription, review the script, and confirm the target before it makes changes. Some tests need additional permissions or scopes.

    The script refuses to overwrite an existing identity, override variable, or override secret. It preserves other protection settings on an existing `avm-validation` environment. Do not run setup concurrently. If a command fails after making changes, inspect the fork and Azure resources before cleaning up or rerunning.

    ```powershell
    $repository = '<owner>/<fork>'
    $identityName = '<new-identity-name>'
    $location = '<azure-region>'

    function Invoke-Gh {
        & gh @args
        if ($LASTEXITCODE -ne 0) { throw "GitHub CLI failed with exit code $LASTEXITCODE." }
    }

    function Invoke-Az {
        & az @args
        if ($LASTEXITCODE -ne 0) { throw "Azure CLI failed with exit code $LASTEXITCODE." }
    }

    $ErrorActionPreference = 'Stop'
    if (@($repository, $identityName, $location |
            Where-Object { [string]::IsNullOrWhiteSpace($_) }).Count -or
        $repository -notmatch '^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$' -or
        $identityName -match '[<>]' -or
        $location -match '[<>]') {
        throw 'Replace all placeholders with literal values.'
    }

    $repo = Invoke-Gh api "repos/$repository" | ConvertFrom-Json
    if (-not $repo.fork -or $repo.parent.full_name -ne 'Azure/bicep-registry-modules') {
        throw 'The repository must be a fork of Azure/bicep-registry-modules.'
    }
    $actions = Invoke-Gh api "repos/$repository/actions/permissions" | ConvertFrom-Json
    if (-not $actions.enabled) { throw 'Enable GitHub Actions in the fork before running this script.' }
    $workflow = Invoke-Gh api "repos/$repository/actions/workflows/pr-check.yml" | ConvertFrom-Json
    if ($workflow.state -notin @('active', 'disabled_manually', 'disabled_inactivity')) {
        throw "Unexpected PR check workflow state: $($workflow.state)"
    }
    $oidc = Invoke-Gh api "repos/$repository/actions/oidc/customization/sub" | ConvertFrom-Json
    if (-not $oidc.use_default -or -not $oidc.sub_claim_prefix) {
        throw 'This script requires the default GitHub OIDC subject. Configure customized subjects separately.'
    }
    $subject = "$($oidc.sub_claim_prefix):environment:avm-validation"
    $account = Invoke-Az account show --output json | ConvertFrom-Json
    $subscriptionId = $account.id
    [void][guid]::Parse($subscriptionId)
    $resourceGroup = "$identityName-rg"
    $cloud = Invoke-Az cloud show --query name --output tsv
    if ($cloud -ne 'AzureCloud') { throw 'This workflow setup supports the Azure public cloud only.' }
    $resourceGroupExists = Invoke-Az group exists --subscription $subscriptionId --name $resourceGroup --output tsv
    if ($resourceGroupExists -notin @('true', 'false')) { throw 'Unexpected resource group status.' }
    if ($resourceGroupExists -eq 'true') {
        $identities = @(Invoke-Az identity list --subscription $subscriptionId `
            --resource-group $resourceGroup --output json | ConvertFrom-Json)
        if ($identities.name -contains $identityName) { throw 'The identity already exists.' }
    }

    $names = @('ARM_CLIENT_ID_OVERRIDE', 'ARM_TENANT_ID_OVERRIDE', 'ARM_SUBSCRIPTION_ID_OVERRIDE')
    $existing = @(
        Invoke-Gh variable list --repo $repository --json name --jq '.[].name'
        Invoke-Gh secret list --repo $repository --json name --jq '.[].name'
    )
    $environments = @(Invoke-Gh api --paginate "repos/$repository/environments?per_page=100" `
        --jq '.environments[].name')
    $environmentExists = $environments -contains 'avm-validation'
    if ($environmentExists) {
        $existing += @(
            Invoke-Gh variable list --repo $repository --env avm-validation --json name --jq '.[].name'
            Invoke-Gh secret list --repo $repository --env avm-validation --json name --jq '.[].name'
        )
    }
    if (@($names | Where-Object { $existing -contains $_ }).Count) {
        throw 'An override variable or secret already exists; review it before proceeding.'
    }

    Write-Host "Fork: $repository; test subscription: $($account.id)"
    Write-Host "Create or reuse resource group $resourceGroup, create UAMI $identityName, and grant subscription-wide Contributor."
    if ((Read-Host 'Type CREATE to confirm this is an authorized test subscription') -cne 'CREATE') {
        throw 'Cancelled; no changes made.'
    }
    if ($workflow.state -ne 'active') {
        Invoke-Gh workflow enable pr-check.yml --repo $repository
    }
    Invoke-Gh api --method PUT "repos/$repository/environments/avm-validation" `
        -F 'deployment_branch_policy=null' | Out-Null
    if ($resourceGroupExists -eq 'false') {
        Invoke-Az group create --subscription $subscriptionId --name $resourceGroup `
            --location $location --output none
    }
    $identity = Invoke-Az identity create --subscription $subscriptionId `
        --resource-group $resourceGroup --name $identityName --location $location `
        --output json | ConvertFrom-Json
    Invoke-Az identity federated-credential create --subscription $subscriptionId `
        --resource-group $resourceGroup --identity-name $identityName --name 'github-avm-validation' `
        --issuer 'https://token.actions.githubusercontent.com' --subject $subject `
        --audiences 'api://AzureADTokenExchange' --output none
    Invoke-Az role assignment create --subscription $subscriptionId `
        --assignee-object-id $identity.principalId --assignee-principal-type ServicePrincipal `
        --role Contributor --scope "/subscriptions/$($account.id)" --output none
    Invoke-Gh variable set ARM_CLIENT_ID_OVERRIDE --repo $repository --body $identity.clientId
    Invoke-Gh variable set ARM_TENANT_ID_OVERRIDE --repo $repository --body $account.tenantId
    Invoke-Gh variable set ARM_SUBSCRIPTION_ID_OVERRIDE --repo $repository --body $account.id
    Write-Host 'Setup complete. Run the workflow for the changes you want to test.'
    ```

    The IDs are not credentials. The workflow also accepts repository secrets with the same names, which take precedence over variables. Overrides apply only to manual runs in a fork, not upstream PR runs. Do not pass credentials as workflow inputs.

1. In the fork, open **Actions > .Module - PR Check > Run workflow**. Select the version containing the changes to test, enter the module path in `modulePaths`, leave `authoringSource` as `gallery` and `authoringRef` empty, and enable `runE2E`. Run the workflow and inspect the checks and cleanup results. `runE2E` selects required and optional scenarios.

Use only a test subscription and identity you are authorized to use. Tests can create, update, and remove resources and incur costs. For test-specific inputs and fork secret limitations, see [custom CI parameters]({{% siteparam base %}}/contributing/bicep/advanced/#custom-ci-parameters).

{{% /expand %}}

## 6. Raise or Update PR

Push your branch and open a PR targeting upstream `main`. Follow the PR template and provide a meaningful title and description. For a new module, link the PR on its proposal issue and notify its triager or `@Azure/azure-verified-modules-tooling-contributors`; after merge, update the issue with a **Merged** comment and notify them again.

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

Create the PR from your fork's branch to `main` in `Azure/bicep-registry-modules`.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

Create the PR from your upstream branch to `main`.

{{% /tab %}}

{{< /tabs >}}

## 7. Approve and monitor CI tests

PR validation and applicable unit and integration tests run automatically. Review their results and update your branch if checks fail. No fork workflow setup is required for these upstream checks. If a test needs environment-specific inputs, coordinate [custom CI parameters]({{% siteparam base %}}/contributing/bicep/advanced/#custom-ci-parameters) with maintainers.

For Azure Local examples, see [Azure Local module testing]({{% siteparam base %}}/contributing/azure-local/).

Open a PR early and use these checks while iterating. When the contribution is ready for deployment tests, request an e2e label; delaying those tests avoids unnecessary cloud costs and runtime.

An authorized maintainer must apply at least one of these labels to a same-repository PR to run its automatic e2e tests:

- `PR: Run Required E2E Tests` runs the applicable required scenarios for the module class. Resource modules require `defaults` and `waf-aligned`; pattern and utility modules require `defaults` only. A WAF-aligned scenario is optional for pattern and utility modules.
- `PR: Run All E2E Tests` runs the required scenarios and all optional scenarios.

Every selected scenario must pass the single `Report check status` merge gate. Missing required scenarios produce a warning, but existing required scenarios cannot be ignored to bypass checks. Required scenario names and semantics are defined in [BCPRMNFR1]({{% siteparam base %}}/spec/BCPRMNFR1) and [SNFR2]({{% siteparam base %}}/spec/SNFR2). Manual dispatch is a separate operator path; merge queues are not supported.

{{< tabs groupid="persona" >}}

{{% tab title="Fork Contributor" %}}

Labels do not give a fork PR access to credentials. An authorized FTE must perform the [release-branch handoff](#running-e2e-for-external-contributions) so the same-repository follow-up PR can run authenticated e2e tests and satisfy the merge gate.

{{% /tab %}}

{{% tab title="Upstream Contributor" %}}

For an upstream PR, apply the label for the required scenarios or the label that also includes optional scenarios. Keep a label on the PR for automatic e2e testing on subsequent updates.

{{% /tab %}}

{{< /tabs >}}

### Running e2e for external contributions

Immediately before the handoff, an FTE must review the source code, dependencies, and workflow changes for security at the exact current PR head. Review the new head again if it changes. Authenticate the GitHub CLI (`gh`) as an authorized FTE with upstream access, then run:

```powershell
avm release-branch `
  --repository Azure/bicep-registry-modules `
  --pull-request 123
```

The command cannot verify which commit was reviewed. It captures the current head and stops if it changes during the handoff. It creates a release branch from `main`, retargets and merges the fork PR into that branch, opens a follow-up PR to `main`, and labels it `PR: Run Required E2E Tests`. An authorized maintainer may instead use `PR: Run All E2E Tests` to include optional scenarios. Restrict write access to the release branch and review any later changes before E2E testing or merging the follow-up PR. Use `--whatif` to preview; the command does not bypass repository protections.

If the handoff fails, inspect the fork PR and release branch before recovering manually; do not blindly rerun it. If E2E tests fail after a successful handoff, the original fork PR has been merged. Open a new fork PR containing the original changes and fixes, review its current head, and perform a new handoff. Inspect the existing follow-up PR and release branch before proceeding.

## 8. Review and merge PR

Address review feedback and request a re-review after updates. Authors cannot approve their own PRs.

{{< tabs groupid="persona" >}}

{{% tab title="External Contributor" %}}

Address review comments, update your branch, and request a re-review. An eligible repository team member merges the PR when required approvals and checks pass.

{{% /tab %}}

{{% tab title="Module Owner" %}}

A new module requires AVM core team review before merging. For ordinary changes, any eligible BRM repository team member may approve and merge under repository rules. Changes to `metadata.json` require [metadata code-owner review]({{% siteparam base %}}/contributing/module-metadata/#submit-and-review-a-change).

{{% /tab %}}

{{< /tabs >}}

<span id="9-module-release"></span>

## 9. Automated release

After merge, the [module release workflow](https://github.com/Azure/bicep-registry-modules/blob/main/.github/workflows/release.yml) runs on pushes to `main` and can also be started manually. It discovers pending releases, checks the changelog, and creates scoped release tags. Module owners must verify both the release workflow and subsequent publication to the public Bicep registry; tag creation alone does not prove publication. [Metadata-only changes]({{% siteparam base %}}/contributing/module-metadata/) must not trigger a module release.
