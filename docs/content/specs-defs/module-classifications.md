---
title: Module Classifications
url: /specs/shared/module-classifications/
description: Module Classifications for the Azure Verified Modules (AVM) program
---

## Module Classification Definitions

AVM defines three module classifications: **Resource Modules**, **Pattern Modules**, and **Utility Modules**. These can be created, published, and consumed, as defined in the table below:

<!-- markdownlint-disable -->
| Module Class | Definition | Who is it for? |
| --------------------- | ---------- | -------------- |
|**Resource Module** | Deploys a primary resource with WAF high priority/impact best practice configurations set by default, e.g., availability zones, firewall, enforced Entra ID authentication and other shared interfaces, e.g., RBAC, Locks, Private Endpoints etc. (if supported). See [What does AVM mean by "WAF Aligned"?]({{% siteparam base %}}/faq/#what-does-avm-mean-by-waf-aligned) <br><br> They MAY include related resources, e.g. VM contains disk & NIC. Focus should be on customer experience. A customer would expect that a VM module would include all required resources to provision a VM. <br><br> Furthermore, Resource Modules MUST NOT deploy external dependencies for the primary resource. E.g. a VM needs a vNet and Subnet to be deployed into, but the vNet will not be created by the VM Resource Module.<br><br> Finally, a resource can be anything such as Microsoft Defender for Cloud Pricing Plans, these are still resources in ARM and can therefore be created as a Resource Module. | People who want to craft bespoke architectures that default to WAF best practices, where appropriate, for each resource. <br><br> People who want to create pattern modules. |
| **Pattern Module** | Deploys multiple resources, usually using Resource Modules. They can be any size but should help accelerate a common task/deployment/architecture. <br><br> Good candidates for pattern modules are those architectures that exist in [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/), or other official documentation. <br><br> *Note:* Pattern modules can contain other pattern modules, however, pattern modules MUST NOT contain references to non-AVM modules. Pattern modules require an executable defaults example; a WAF-aligned example is optional. | People who want to deploy reusable patterns and architectures with a minimal defaults example. |
| **Utility Module** | Implements a function or routine that can be flexibly reused in resource or pattern modules - e.g., a function that retrieves the endpoint of an API or portal of a given environment. <br><br>It MUST NOT deploy any Azure resources other than deployment scripts. | People who want to leverage commonly used functions/routines/helpers in their module, instead of re-implementing them locally. |
<!-- markdownlint-enable -->

Module classes describe what a module deploys. To learn who owns modules, see [Module Ownership Tiers]({{% siteparam base %}}/specs/shared/module-ownership-tiers/).

## Utility Module Naming

Utility modules follow the naming conventions below:

- Bicep: `avm/utl/<hyphenated grouping/category name>/<hyphenated utility module name>`. Modules are kept under the `avm/utl` folder in the BRM repository.
- Terraform: `avm-utl-<utility-module-name>`. Repositories are named after the utility module (e.g., `terraform-azure-avm-utl-<my utility module>`).
