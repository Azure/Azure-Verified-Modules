---
title: New Module Setup
linktitle: New Module Setup
description: Request a new Terraform module folder in the Azure/avm monorepo
weight: 6
---

For a new Terraform module, the AVM engineering team sets up the module: its folder under `tf/` in [`Azure/avm`](https://github.com/Azure/avm) with its root `metadata.json`, the `Azure/terraform-<provider>-avm-*` publishing repository for the Terraform Registry, and its CI test configuration. Do not create the module folder or publishing repository yourself.

The module folder path follows the module name, for example `tf/utl/network-ip-addresses`:

| Module type | Path                       |
| ----------- | -------------------------- |
| Resource    | `tf/res/<family>/<module>` |
| Pattern     | `tf/ptn/<module>`          |
| Utility     | `tf/utl/<module>`          |

Module owners should request setup in the [PR Review Teams channel](https://teams.microsoft.com/l/channel/19%3Aca9fbe77f67a474ba2033c569b516163%40thread.tacv2/PR%20Review?groupId=f07f871f-f252-4b20-b9ef-9a4ecfdc14f1&tenantId=72f988bf-86f1-41af-91ab-2d7cd011db47), mention the **AVM Engineering Owners** tag in the thread, and include a link to the approved module proposal.

Use this template, replacing the placeholders and selecting the **AVM Engineering Owners** tag in Teams to create the mention:

```text
@AVM Engineering Owners

Please set up the Terraform module <module name> in Azure/avm.
Approved module proposal: <link>
```

For contributor access and tooling, see [Terraform prerequisites]({{% siteparam base %}}/contributing/terraform-monorepo/prerequisites/). Once the module folder is ready, follow the [contribution flow]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/). Add submodules yourself with [`avm init -ChildModule`]({{% siteparam base %}}/contributing/terraform-monorepo/contribution-flow/#initialize-local-metadata-for-a-new-submodule).
