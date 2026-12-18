---
title: Advanced Topics & FAQ
linktitle: Advanced
description: Advanced scenarios, FAQ, and troubleshooting for AVM Terraform module contributions in the Azure/avm monorepo
weight: 5
---

This page covers advanced scenarios and frequently asked questions that go beyond the standard [contribution flow]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/).

---

## Offline and air-gapped module mirroring

The [offline sync utility](https://github.com/Azure/Azure-Verified-Modules/tree/main/utilities/terraform/offline-sync) mirrors AVM Terraform modules and rewrites registry dependencies as git references for offline or air-gapped environments.

> [!WARNING]
> This utility is an example for advanced users familiar with PowerShell, Git, and Terraform module management. It is provided as-is and is not supported for production use.

---

## Azure test identity and subscriptions

CI runs authenticated checks and E2E tests in the shared `avm-validation` environment, using a centrally managed test identity and subscription pool. The AVM core team sets up each module's test identity when the module is created or moves to `Azure/avm`; module owners don't need to do anything. Contributors do not create identities, federated credentials, or secrets.

Module-specific E2E inputs are repository-scope Actions variables or secrets in `Azure/avm` named `TF_VAR_<variable_name>`, using the exact Terraform variable name and case, for example `TF_VAR_license_key`. An engineering owner adds them. Use secrets for sensitive values; a secret overrides a variable with the same name.

These values are available to every module's E2E run, so choose names that won't clash with other modules, and don't reuse another module's name for a different value. `TF_VAR_ARM_CLIENT_ID_OVERRIDE` and `TF_VAR_ARM_TENANT_ID_OVERRIDE` are removed before E2E runs and cannot be used.

---

## OPA (Conftest) policy exceptions

Conftest checks the plan for compliance with the Well-Architected Framework using [OPA policies](https://github.com/Azure/policy-library-avm).

If you get policy failures that need an exception, create a `.rego` file in the `exceptions` sub-directory of the relevant example:

```rego
package Azure_Proactive_Resiliency_Library_v2
import rego.v1
exception contains rules if {
  rules = ["configure_aks_default_node_pool_zones"]
}
```

---

## TFLint rule overrides

[TFLint](https://github.com/terraform-linters/tflint) checks AVM spec compliance using the [AVM custom ruleset](https://github.com/Azure/tflint-ruleset-avm). See the [AVM TFLint rules guide]({{% siteparam base %}}/contributing/terraform/tflint-rules/) for every enabled AVM rule, its applicability, exact disable block, and override precedence.

To override a rule, create one of the following HCL files in the root of your module folder:

| File | Scope |
| --- | --- |
| `avm.tflint.override.hcl` | Root module |
| `avm.tflint_module.override.hcl` | Submodules |
| `avm.tflint_example.override.hcl` | Examples |
| `modules/<name>/avm.tflint.override.hcl` | One direct submodule |
| `examples/<name>/avm.tflint.override.hcl` | One direct example |

Example:

```hcl
# Disable the required resource id output rule — this is a pattern module.
rule "avm_output_resource_id_required" {
  enabled = false
}
```

Include a comment explaining why the rule is disabled.

The target-directory override takes precedence over the matching module-wide scope override and applies only to that direct submodule or example. AVM permits only `modules/*` and `examples/*` Terraform roots; nested module or example roots are prohibited and rejected by `Avm.Authoring` convention validation. Use a target override instead of weakening an all-submodule or all-example override.

---

## Excluding examples from end-to-end testing

Create a file called `.e2eignore` in the example directory. Its contents should explain why the example is excluded from tests.

---

## Per-example pre and post scripts

For example-specific setup/teardown:

- `examples/<example_name>/pre.ps1` (optional) — runs before Terraform commands for the example.
- `examples/<example_name>/post.ps1` (optional) — always runs after the example, including after a pre-hook or initialization failure.

Shell equivalents are rejected, and there is no global setup or teardown hook. Each PowerShell hook runs in an isolated process; see [Lifecycle hooks]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#lifecycle-hooks) for `.env`, path, and error-handling guidance.

---

## Issues

1. Raise issues in [`Azure/avm`](https://github.com/Azure/avm/issues/new/choose) with the **AVM - Module Issue** form, and select the module path in **Module Name**. The list is synced automatically from the module index every 6 hours. Raise issues for a submodule or multi-scope module under its parent module.
1. A scheduled workflow routes issues to the module's owners from the `owners` array in `metadata.json`, so routing is not immediate.

---

## Shared repository files

Files at the `Azure/avm` root, such as `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `.gitignore`, `.editorconfig` and `.github/`, are shared by every module and maintained by the AVM core team. Do not copy them into a module folder; see [Files that fail the module check]({{% siteparam base %}}/contributing/terraform-monorepo/composition/#files-that-fail-the-module-check).

---

## Eventual consistency

The Azure Resource Manager API can be eventually consistent. For example, data plane role assignments may not be available immediately after creation.

Use the [AzAPI provider's retry functionality](https://registry.terraform.io/providers/Azure/azapi/latest/docs) to handle eventual consistency instead of arbitrary `time_sleep` delays. The AzAPI provider supports configurable retry with `retry` blocks that can match on specific error codes, providing a more reliable and efficient approach.
