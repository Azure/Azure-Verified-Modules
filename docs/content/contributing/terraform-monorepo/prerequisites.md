---
title: Prerequisites
linktitle: Prerequisites
description: Prerequisites for contributing to AVM Terraform modules in the Azure/avm monorepo
weight: 1
---

## GitHub Account

To contribute, you need a personal public GitHub account. Most external contributors work from a fork of [`Azure/avm`](https://github.com/Azure/avm) and do not need membership in the Azure organization or an AVM access package.

Microsoft employees, interns, and vendors who need Azure organization access must:

1. Enable [two-factor authentication (2FA)](https://docs.github.com/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) on the GitHub account.
1. Add their `@microsoft.com` email address to the GitHub account.
1. [Link the GitHub account](https://repos.opensource.microsoft.com/link) to their Microsoft corporate identity.
1. Separately [join the Azure organization](https://repos.opensource.microsoft.com/orgs/Azure).

Linking an account does not itself join an organization. See the [Microsoft Open Source account-linking guidance](https://docs.opensource.microsoft.com/github/opensource/accounts/linking) for details. External contributors must sign the Microsoft Contributor License Agreement (CLA) before their contribution can be accepted.

## Upstream Contributor Access

{{% notice style="note" %}}
This step is only required for contributors who need to create branches in `Azure/avm`. Most external and one-off contributors use forks and do not need an AVM access package.
{{% /notice %}}

Microsoft FTE module owners and other approved FTE contributors request access through the **Azure Verified Modules (AVM) Module Contributors** access package:

- [Azure Verified Modules (AVM) Module Contributors — Access Package](https://aka.ms/avm/id/access-package/module-contributor)

Eligible Microsoft non-FTE module contributors, including vendors, who need recurring upstream access use the non-FTE package:

- [Azure Verified Modules (AVM) Module Contributors - Non-FTE — Access Package](https://myaccess.microsoft.com/@microsoft.onmicrosoft.com#/access-packages/9ec82cee-0e7e-4539-9fbf-a3cd0a79414d)

Sign in to My Access with the corporate identity that you use for AVM. Its user principal name (UPN) must start with `v-`. My Access applies additional eligibility criteria when you request the package, so a `v-` UPN alone does not guarantee access.

Both packages grant the same AVM contributor group memberships. Approval provides group-based repository access; it does not make a contributor a module owner. Module owners must still be Microsoft FTEs and be recorded separately in module metadata.

{{% notice style="tip" %}}
Until your access request is approved, you can continue to contribute from a fork and raise PRs for review.
{{% /notice %}}

## Required Tooling

{{% notice style="tip" %}}
`Avm.Authoring` supports Windows, Linux, and macOS. Use PowerShell 7.4 or later on every platform.
{{% /notice %}}

- [Git](https://git-scm.com/downloads)

  ```powershell
  git config --global user.name "Your Name"
  git config --global user.email "you@example.com"
  ```

- [PowerShell 7.4 or later](https://learn.microsoft.com/powershell/scripting/install/installing-powershell)
- [`Avm.Authoring`](https://github.com/Azure/azure-verified-modules-tools#install) from Microsoft Artifact Registry (MAR)

  MAR is not registered by default. Use `Microsoft.PowerShell.PSResourceGet` 1.2.0 or later. If needed, upgrade it, then start a new PowerShell session:

  ```powershell
  Install-PSResource -Name Microsoft.PowerShell.PSResourceGet `
      -Version 1.2.0 `
      -Repository PSGallery `
      -Scope CurrentUser
  ```

  Register MAR once, then install the module:

  ```powershell
  Import-Module Microsoft.PowerShell.PSResourceGet -MinimumVersion 1.2.0
  Register-PSResourceRepository -Name MAR `
      -Uri 'https://mcr.microsoft.com' `
      -ApiVersion ContainerRegistry `
      -Trusted
  Install-PSResource -Name avm.authoring `
      -Repository MAR `
      -Scope CurrentUser
  Import-Module Avm.Authoring
  avm doctor
  ```

  Use lowercase `avm.authoring` for the registry lookup; no Azure sign-in is needed. To update from MAR, repeat `Install-PSResource` with `-Reinstall`, then start a new PowerShell session. `avm update` still uses PowerShell Gallery. The module downloads, verifies, and caches its managed tools, including Terraform, on demand. Run `avm doctor --install` to preload every supported tool. Docker and Podman are not required.
- [Azure CLI](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli)
- [GitHub CLI](https://cli.github.com/), for forking and for the fork handoff
- [Visual Studio Code](https://code.visualstudio.com/download)
  - [HashiCorp Terraform extension](https://marketplace.visualstudio.com/items?itemName=hashicorp.terraform)
  - [Microsoft Azure Terraform extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-azureterraform)
  - [EditorConfig extension](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)
