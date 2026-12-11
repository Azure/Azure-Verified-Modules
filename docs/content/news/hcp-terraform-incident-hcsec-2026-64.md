---
title: AVM Impact from the HCP Terraform Incident (HCSEC-2026-64)
linktitle: AVM Impact from the HCP Terraform Incident (HCSEC-2026-64)
weight: 1
description: Impact of the HCP Terraform incident (HCSEC-2026-64) on AVM Terraform module releases, and how to use new module versions in the meantime
---

{{% notice style="warning" title="Status: Ongoing" icon="triangle-exclamation" %}}

**Last updated: 11 December 2026, 12:00 UTC**

HashiCorp has taken the HCP Terraform platform offline. Because of this, new AVM Terraform module versions cannot be published to the Terraform Registry at this time. AVM Bicep modules are not affected.

{{% /notice %}}

## Summary

HashiCorp has identified unauthorized access within the HCP Terraform environment and has suspended HCP Terraform services while they investigate. For full details, see:

- [HashiCorp status page for the HCP Terraform incident](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W)
- [HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844)

We are aware of the incident and we support HashiCorp as they work to resolve it. We are monitoring the situation and the guidance from HashiCorp. We encourage all customers to do the same, and to follow the recommendations in the HashiCorp security bulletin.

## Impact on AVM

### AVM Terraform modules

The HCP Terraform outage stops new AVM Terraform module versions from being published to the [Terraform Registry](https://registry.terraform.io/namespaces/Azure).

We are still reviewing and merging changes, and creating new Git tags and GitHub releases in the AVM Terraform module repositories. These new versions are available from GitHub, but not yet from the Terraform Registry.

When the Terraform Registry can accept new versions, we will make sure all AVM Terraform module releases published during the outage are available from the registry.

### AVM Bicep modules

This issue only affects AVM Terraform modules. AVM Bicep modules are **not** affected. They are published to the Microsoft Container Registry (MCR), and you can continue to use them as normal.

## What to do if you need a new AVM Terraform module version now

If you need an AVM Terraform module version that is available as a GitHub release, but is not yet available from the Terraform Registry, you can change the module `source` to reference the module's GitHub repository directly.

We recommend that you pin the `source` to the full commit SHA of the release, not only to the tag. A commit SHA cannot change, so you always get the exact code you reviewed.

### Before you change the source

Changing the `source` from the Terraform Registry to Git is not a breaking change by itself. Keep these points in mind:

- **Your state is not affected.** Terraform tracks resources by the module address, for example `module.storage_account`, not by the `source`. If you keep the same module block name and the same module version, `terraform plan` shows no changes.
- **Run `terraform init` after you change the `source`.** Terraform must download the module from the new source.
- **Remove the `version` argument.** The `version` argument is only supported for modules from a registry. See [Module Sources - Generic Git Repository](https://developer.hashicorp.com/terraform/language/modules/sources#generic-git-repository) for more details.
- **Make sure Git and GitHub are reachable.** The machine that runs Terraform needs the `git` client and HTTPS access to `github.com`.
- **Check the release notes before you move to a newer version.** A newer module version can contain breaking changes, whatever the `source`.

### Example

The example below uses the [AVM Storage Account module](https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount). The version and commit SHA are for illustration only. Replace them with the release that you need.

Your current module block, using the Terraform Registry, looks similar to this:

```terraform
module "storage_account" {
  source  = "Azure/avm-res-storage-storageaccount/azurerm"
  version = "0.11.0"

  # ... module inputs ...
}
```

To use the GitHub repository instead, pinned to the commit SHA of the release (recommended):

```terraform
module "storage_account" {
  # v0.11.0
  source = "git::https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount.git?ref=226f9bbefcc9299ad46f6263fc9005edb39a38e5"

  # ... module inputs ...
}
```

Alternatively, you can pin to the release tag. This is less secure than a commit SHA, because a tag can be moved to a different commit:

```terraform
module "storage_account" {
  source = "git::https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount.git?ref=v0.11.0"

  # ... module inputs ...
}
```

### Find the commit SHA for a release

Use one of these methods:

- On the module's GitHub repository, open **Releases**, select the release, and copy the full commit SHA shown for the tag.
- Run `git ls-remote` against the module repository, with the tag name:

    ```shell
    git ls-remote --tags https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount.git v0.11.0 "v0.11.0^{}"
    ```

    If the output has a line ending in `^{}`, use the SHA from that line. Otherwise, use the SHA from the only line.

### When the Terraform Registry is available again

When the version you need is available from the Terraform Registry, change the `source` back to the registry address and add the `version` argument again.

## Where to get help

- For questions about a specific AVM Terraform module, raise an issue in the GitHub repository of that module.
- For questions about HCP Terraform or the Terraform Registry, follow the [HashiCorp status page](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W) and the [HCSEC-2026-64 security bulletin](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844).

We will update this page as the situation changes.
