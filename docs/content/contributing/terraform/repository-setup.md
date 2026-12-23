---
title: Repository Creation Process
linktitle: Repository Setup
description: Request a new Terraform module repository
weight: 6
---

For a new Terraform module, the AVM engineering team creates and configures the repository, including its root metadata. Repository creation requires partner approval, and the shared JIT tie must be completed by authorized people.

Module owners should request repository creation in the [PR Review Teams channel](https://teams.microsoft.com/l/channel/19%3Aca9fbe77f67a474ba2033c569b516163%40thread.tacv2/PR%20Review?groupId=f07f871f-f252-4b20-b9ef-9a4ecfdc14f1&tenantId=72f988bf-86f1-41af-91ab-2d7cd011db47), mention the **AVM Engineering Owners** tag in the thread, and include a link to the approved module proposal. Do not create the repository yourself.

Use this template, replacing the placeholders and selecting the **AVM Engineering Owners** tag in Teams to create the mention:

```text
@AVM Engineering Owners

Please create the Terraform repository for <module name>.
Approved module proposal: <link>
```

For contributor access and tooling, see [Terraform prerequisites]({{% siteparam base %}}/contributing/terraform/prerequisites/). Once the repository is ready, follow the [contribution flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/).
