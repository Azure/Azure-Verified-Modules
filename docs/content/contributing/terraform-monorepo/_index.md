---
title: Terraform Monorepo Contribution Guide
linktitle: Terraform Monorepo Modules
description: Terraform Contribution Guidance for AVM modules developed in the Azure/avm monorepo
---

{{% notice style="important" %}}
**Every new AVM Terraform module MUST use AzAPI for all control-plane resources and supported data-plane operations.** AzureRM is permitted only for a specific unsupported data-plane/non-ARM API operation under the narrow [TFFR3]({{% siteparam base %}}/spec/TFFR3) exception. This rule applies to the root module, submodules, examples, end-to-end tests, Terraform tests, fixtures, and documentation snippets; supporting control-plane resources in every surface must use AzAPI.

While this page describes and summarizes important aspects of contributing to AVM, it only references _some_ of the shared and language specific requirements.

Therefore, this contribution guide **MUST** be used in conjunction with the [Terraform specifications]({{% siteparam base %}}/specs/tf/). **All AVM modules MUST meet the applicable requirements in those specifications.**
{{% /notice %}}

AVM Terraform modules are developed, tested and released in the [`Azure/avm`](https://github.com/Azure/avm) repository. Each module has its own folder:

| Module type | Path                       |
| ----------- | -------------------------- |
| Resource    | `tf/res/<family>/<module>` |
| Pattern     | `tf/ptn/<module>`          |
| Utility     | `tf/utl/<module>`          |

A module is developed here when its [module index]({{% siteparam base %}}/indexes/) entry links to `https://github.com/Azure/avm/tree/main/tf/...` and its folder exists under `tf/` on `Azure/avm` `main`.

Each module is published to the Terraform Registry from its own `Azure/terraform-<provider>-avm-*` repository (`<provider>` is `azurerm`, `azapi` or `azure`). Automation writes those repositories; do not open pull requests or issues there.

## Summary

This section lists AVM's Terraform contribution guidance for `Azure/avm`.

- [Prerequisites]({{% siteparam base %}}/contributing/terraform-monorepo/prerequisites/) — tooling and access requirements
- [Contribution Flow]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/) — end-to-end guide for owners and contributors, including testing and release
- [Module Metadata]({{% siteparam base %}}/contributing/module-metadata/) - maintaining module details and ownership
- [Composition]({{% siteparam base %}}/contributing/terraform-monorepo/composition/) — module structure, code styling, interfaces
- [Review]({{% siteparam base %}}/contributing/terraform-monorepo/review/) — module review process before publishing
- [Advanced Topics & FAQ]({{% siteparam base %}}/contributing/terraform-monorepo/advanced/) — OPA exceptions, TFLint overrides, hooks
- [AVM TFLint Rules]({{% siteparam base %}}/contributing/terraform/tflint-rules/) — custom rules, their requirements, and supported overrides
- [New Module Setup]({{% siteparam base %}}/contributing/terraform-monorepo/new-module/) — requesting a new module folder in `tf/`
- [Moving to the monorepo: what changes]({{% siteparam base %}}/contributing/terraform-monorepo/onboarding/) — short guide for owners of modules moving into `Azure/avm`
