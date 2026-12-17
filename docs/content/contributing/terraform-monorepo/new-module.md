---
title: New Module Setup
linktitle: New Module Setup
description: Request a new Terraform module folder in the Azure/avm monorepo
weight: 6
---

For a new Terraform module, the AVM core team sets up the module: its folder under `tf/` in [`Azure/avm`](https://github.com/Azure/avm) with its root `metadata.json`, the `Azure/terraform-<provider>-avm-*` publishing repository for the Terraform Registry, and its test identity. Do not create the module folder or publishing repository yourself.

The module folder path follows the module name, for example `tf/utl/network-ip-addresses`:

| Module type | Path                       |
| ----------- | -------------------------- |
| Resource    | `tf/res/<family>/<module>` |
| Pattern     | `tf/ptn/<module>`          |
| Utility     | `tf/utl/<module>`          |

To request setup, contact the AVM core team in the [PR Review Teams channel](https://teams.microsoft.com/l/channel/19%3Aca9fbe77f67a474ba2033c569b516163%40thread.tacv2/PR%20Review?groupId=f07f871f-f252-4b20-b9ef-9a4ecfdc14f1&tenantId=72f988bf-86f1-41af-91ab-2d7cd011db47) with a link to your approved module proposal.

For contributor access and tooling, see [Terraform prerequisites]({{% siteparam base %}}/contributing/terraform-monorepo/prerequisites/). Once the module folder is ready, follow the [contribution flow]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/). Add submodules yourself with [`avm init -ChildModule`]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#initialize-local-metadata-for-a-new-submodule).
