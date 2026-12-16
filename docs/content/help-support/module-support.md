---
title: Module Support
description: Module Support for the Azure Verified Modules (AVM) program
---

{{% notice style="important" title="AVM is now owned by Azure engineering" %}}

On **13 October 2026**, AVM moved into the Azure Deployments team within Microsoft's Azure engineering organization.

This move adds dedicated engineering resources to AVM. It also replaces the previous day-based response targets with the support model described below.

For more information, read [Azure Verified Modules (AVM) is now owned by Azure engineering](https://techcommunity.microsoft.com/blog/azuretoolsblog/azure-verified-modules-avm-is-now-owned-by-azure-engineering/4563822).

{{% /notice %}}

AVM is an open-source Microsoft project with dedicated engineers and distributed module ownership. The AVM Core Team maintains modules directly and improves the shared specifications, tooling, automation, and framework. For who owns which modules, see [Module Ownership Tiers]({{% siteparam base %}}/specs/shared/module-ownership-tiers/).

## Support Statement

AVM follows the support model used by Azure CLI, Azure PowerShell, Bicep, AzAPI, and the AzureRM Terraform provider.

- Report module bugs and feature requests in the module's GitHub repository.
- AVM does not provide fixed response or resolution targets for GitHub issues.

Dedicated engineers maintain modules and improve the framework used by all module owners. This commitment replaces the previous day-based targets, which AVM could not meet consistently.

### Security vulnerabilities

Do not report security vulnerabilities through public GitHub issues. Report them privately to the [Microsoft Security Response Center](https://aka.ms/opensource/security/create-report), as described in the [repository security policy](https://github.com/Azure/Azure-Verified-Modules/security/policy).

{{% notice style="caution" title="AVM is Open-Source" %}}

AVM is open-source, therefore, contributions are welcome via Pull Requests or comments in Issues from anyone in the world at any time on any Pull Request or Issues to assist AVM module owners 🌐

Review the [contribution guidance]({{% siteparam base %}}/contributing) to get involved!

{{% /notice %}}

{{% notice style="tip" %}}

Issues that are likely related to an AVM module should be directly submitted on the module's GitHub repository as an "*AVM - Module Issue*". To identify the correct code repository, see the AVM [module indexes]({{% siteparam base %}}/indexes).

If an issue is likely related to the Azure platform, its APIs or configuration, script or programming languages, etc., you need to [raise a ticket with Microsoft CSS (Microsoft Customer Services & Support)](https://azure.microsoft.com/support/create-ticket) where your ticket will be triaged for any platform issues. If deemed a platform issue, the ticket will be addressed accordingly. In case it's deemed not a platform but a module issue, you will be redirected to submit a module issue on GitHub.

{{% /notice %}}

---

## Orphaned Modules

A module becomes orphaned when it has no active module owner. See [Module Lifecycle]({{% siteparam base %}}/specs/shared/module-lifecycle/) for more information.

{{% notice style="info" %}}

The AVM Core Team provides [essential maintenance]({{% siteparam base %}}/specs/shared/module-lifecycle/#3-orphaned-modules) and looks for a new owner. The [module indexes]({{% siteparam base %}}/indexes/) show these modules as `Orphaned`.

- **Report a module issue:** Use the usual [Bicep module issue form](https://aka.ms/BRM/AVMModuleIssue) or the [Terraform module's repository]({{% siteparam base %}}/indexes/terraform/).
- **Ask why a module has no owner:** Open a general [AVM Question/Feedback issue](https://github.com/Azure/Azure-Verified-Modules/issues/new?template=1_question_feedback.yml).
- **Take ownership:** [Submit a pull request]({{% siteparam base %}}/contributing/module-metadata/#adopt-an-orphaned-module) adding yourself to `owners` in the module's root `metadata.json`. You do not need to open an issue or comment first.

{{% /notice %}}
