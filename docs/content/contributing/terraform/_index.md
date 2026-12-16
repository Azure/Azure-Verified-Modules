---
title: Terraform Contribution Guide
linktitle: Terraform Modules
description: Terraform Contribution Guidance for the Azure Verified Modules (AVM) program
---

Modules that have moved to the `Azure/avm` monorepo use a different contribution flow: see [Contributing to a Terraform module in Azure/avm]({{% siteparam base %}}/contributing/terraform/monorepo/).

{{% notice style="important" %}}
**Every new AVM Terraform module MUST use AzAPI for all control-plane resources and supported data-plane operations.** AzureRM is permitted only for a specific unsupported data-plane/non-ARM API operation under the narrow [TFFR3]({{% siteparam base %}}/spec/TFFR3) exception. This rule applies to the root module, submodules, examples, end-to-end tests, Terraform tests, fixtures, and documentation snippets; supporting control-plane resources in every surface must use AzAPI.

While this page describes and summarizes important aspects of contributing to AVM, it only references _some_ of the shared and language specific requirements.

Therefore, this contribution guide **MUST** be used in conjunction with the [Terraform specifications]({{% siteparam base %}}/specs/tf/). **All AVM modules MUST meet the applicable requirements in those specifications.**
{{% /notice %}}

## Summary

This section lists AVM's Terraform-specific contribution guidance.

- [Prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/) — tooling and access requirements
- [Contribution Flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/) — end-to-end guide for owners and contributors (includes testing)
- [Module Metadata]({{% siteparam base %}}/contributing/module-metadata/) - maintaining module details and ownership
- [Composition]({{% siteparam base %}}/contributing/terraform/composition/) — module structure, code styling, interfaces
- [Review]({{% siteparam base %}}/contributing/terraform/review/) — module review process before publishing
- [Advanced Topics & FAQ]({{% siteparam base %}}/contributing/terraform/advanced/) — custom subscriptions, OPA exceptions, TFLint overrides
- [AVM TFLint Rules]({{% siteparam base %}}/contributing/terraform/tflint-rules/) — custom rules, their requirements, and supported overrides
- [Repository Setup]({{% siteparam base %}}/contributing/terraform/repository-setup/) — requesting a new module repository
- [Azure/avm Monorepo]({{% siteparam base %}}/contributing/terraform/monorepo/) — contribution, PR and release flow for modules in `Azure/avm`
