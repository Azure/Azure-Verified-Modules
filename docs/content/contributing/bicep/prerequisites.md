---
title: Prerequisites
linktitle: Prerequisites
description: Bicep Contribution Prerequisites for the Azure Verified Modules (AVM) program
weight: 1
---


## GitHub Account

You need a personal public GitHub account. Most external contributors work from a fork and do not need membership in the Azure organization or an AVM access package.

Microsoft employees, interns, and vendors who need Azure organization access must:

1. Enable [two-factor authentication (2FA)](https://docs.github.com/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) on the GitHub account.
1. Add their `@microsoft.com` email address to the GitHub account.
1. [Link the GitHub account](https://repos.opensource.microsoft.com/link) to their Microsoft corporate identity.
1. Separately [join the Azure organization](https://repos.opensource.microsoft.com/orgs/Azure).

Linking an account does not itself join an organization. See the [Microsoft Open Source account-linking guidance](https://docs.opensource.microsoft.com/github/opensource/accounts/linking) for details. External contributors must sign the Microsoft Contributor License Agreement (CLA) before their contribution can be accepted.

## Upstream Contributor Access

{{% notice style="note" %}}
This step is only required for contributors who need upstream repository access. Most external and one-off contributors use forks and do not need an AVM access package.
{{% /notice %}}

Microsoft FTE module owners and other approved FTE contributors request access through the existing **Azure Verified Modules (AVM) Module Contributors** access package:

- [Azure Verified Modules (AVM) Module Contributors — Access Package](https://aka.ms/avm/id/access-package/module-contributor)

Eligible Microsoft non-FTE module contributors, including vendors, who need recurring upstream access use the non-FTE package:

- [Azure Verified Modules (AVM) Module Contributors - Non-FTE — Access Package](https://myaccess.microsoft.com/@microsoft.onmicrosoft.com#/access-packages/9ec82cee-0e7e-4539-9fbf-a3cd0a79414d)

Sign in to My Access with the corporate identity that you use for AVM. Its user principal name (UPN) must start with `v-`. My Access applies additional eligibility criteria when you request the package, so a `v-` UPN alone does not guarantee access.

Both packages grant the same AVM contributor group memberships. Approval provides group-based repository access; it does not make a contributor a module owner. Module owners must still be Microsoft FTEs and be recorded separately in module metadata.

## Recommended Learning

Before you start contributing to the AVM, it is **highly recommended** that you complete the following Microsoft Learn paths, modules & courses:

### Bicep

- [Deploy and manage resources in Azure by using Bicep](https://learn.microsoft.com/learn/paths/bicep-deploy/)
- [Bicep file structure and syntax](https://learn.microsoft.com/azure/azure-resource-manager/bicep/file)
- [Best practices for Bicep](https://learn.microsoft.com/azure/azure-resource-manager/bicep/best-practices)

### Git

- [Introduction to version control with Git](https://learn.microsoft.com/learn/paths/intro-to-vc-git/)

### AVM

- [AVM Bicep Contribution Walkthrough Video (Updated November 2026)](https://www.youtube.com/watch?v=x7lzX6T7TA0)

## Tooling

### Required Tooling

To contribute to this project the following tooling is required:

- [Git](https://git-scm.com/downloads)

  If just installed, set your Git name and email:

    ```PowerShell
    git config --global user.name "John Doe"
    git config --global user.email "johndoe@example.com"
    ```

- [PowerShell 7.4 or later](https://learn.microsoft.com/powershell/scripting/install/installing-powershell)
- [`Avm.Authoring`](https://github.com/Azure/azure-verified-modules-tools), installed from Microsoft Artifact Registry (MAR). PowerShell 7.4 or later and `Microsoft.PowerShell.PSResourceGet` 1.2.0 or later are required. If needed, install the latter from PowerShell Gallery and restart PowerShell:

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

  To update from MAR, repeat `Install-PSResource -Name avm.authoring -Repository MAR -Scope CurrentUser -Reinstall` and start a new PowerShell session. `avm update` uses PowerShell Gallery, not MAR. The module downloads and caches its pinned Bicep CLI on demand; no separate Bicep installation is needed for those commands. See [initializing and updating Bicep module files]({{% siteparam base %}}/contributing/bicep/contribution-flow/).

- [Visual Studio Code](https://code.visualstudio.com/download)
  - [Bicep extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-bicep)

### Recommended Tooling

The following tooling/extensions are recommended to assist you developing for the project:

#### Visual Studio Code Extensions

- [CodeTour extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=vsls-contrib.codetour)
- [ARM Tools extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=msazurermtools.azurerm-vscode-tools)
- [ARM Template Viewer extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=bencoleman.armview)
- [PSRule extension for Visual Studio Code](https://marketplace.visualstudio.com/items?itemName=bewhite.psrule-vscode)
- [EditorConfig for VS Code](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)
- For visibility of Bracket Pairs:
  - Inside Visual Studio Code, add `editor.bracketPairColorization.enabled`: true to your `settings.json`, to enable bracket pair colorization.

#### Desktop Tooling

- [GitHub Desktop](https://desktop.github.com/)
  - To enhance streamlined integration during interactions with upstream repositories, GitHub Desktop will automatically configure your local git repository to use the upstream repository as a remote.
