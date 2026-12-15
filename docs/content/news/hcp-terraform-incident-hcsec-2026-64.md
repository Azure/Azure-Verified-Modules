---
title: AVM Impact from the HCP Terraform Incident (HCSEC-2026-64)
linktitle: AVM Impact from the HCP Terraform Incident (HCSEC-2026-64)
weight: 1
description: Impact of the HCP Terraform incident (HCSEC-2026-64) on AVM Terraform module releases, and how to use new module versions in the meantime. The impact on AVM is now resolved.
---

{{% notice style="green" title="Status: AVM Terraform module publishing restored" icon="check" %}}

**Last updated: 15 December 2026**

HashiCorp restored HCP Terraform. The AVM team published all module versions delayed by the outage to the [Terraform Registry](https://registry.terraform.io/namespaces/Azure).

{{% /notice %}}

## Recovery update: 15 December 2026

At 05:33 UTC, HashiCorp announced full restoration of HCP Terraform. The AVM team has published the delayed module versions. You do not need to switch to a Git source to use those versions.

- [HashiCorp status page for the HCP Terraform incident](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W)
- [HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-15-2026/78844)

HashiCorp disabled auto-apply on all HCP Terraform runs and workspaces as part of restoration. If you use HCP Terraform, review the security bulletin before deciding whether to re-enable auto-apply.

### If you switched to a Git source {#when-the-terraform-registry-is-available-again}

You can now switch back to the Terraform Registry. Keep the module block name unchanged, set `source` to the registry address, and set `version` to the exact release you used from Git. Run `terraform init`, then review `terraform plan` before applying changes.

For example, if you pinned the [AVM Storage Account module](https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount) to the commit for `v0.11.0`, use this registry source and version:

```terraform
module "storage_account" {
  source  = "Azure/avm-res-storage-storageaccount/azurerm"
  version = "0.11.0"

  # ... module inputs ...
}
```

## Summary

HashiCorp suspended HCP Terraform after identifying unauthorized access.

## Impact on AVM

### AVM Terraform modules

During the outage, the AVM team continued to tag and release modules on GitHub but could not publish them to the Terraform Registry. If you kept your registry source, you do not need to change it.

### AVM Bicep modules

The outage did **not** affect AVM Bicep modules. They use the Microsoft Container Registry (MCR).

## Previous outage guidance: Use a Git source {#what-to-do-if-you-need-a-new-avm-terraform-module-version-now}

{{% notice style="info" title="Git source is optional" %}}

The [recovery update](#recovery-update-15-december-2026) supersedes this outage guidance. You no longer need a Git source to get the delayed versions. The guidance below still applies if you choose to use a Git source.

{{% /notice %}}

During the outage, you could use the module's GitHub repository as the `source` for versions not yet available from the Terraform Registry.

If you use a Git source, pin it to the full commit SHA for the release. A full commit SHA identifies the exact commit you reviewed, while a tag can move to a different commit.

### Before you change the source

Changing the `source` from the Terraform Registry to Git does not by itself change the module address. Keep these points in mind:

- **Keep the module address unchanged.** Terraform tracks resources by their addresses, which include the module address, for example `module.storage_account`. To limit the change to the source, keep the module block name, module version, and inputs unchanged.
- **Run `terraform init` after you change the `source`.** Terraform must download the module from the new source. Review `terraform plan` before applying changes.
- **Remove the `version` argument.** The `version` argument is only supported for modules from a registry. See [Module Sources - Generic Git Repository](https://developer.hashicorp.com/terraform/language/modules/sources#generic-git-repository) for more details.
- **Make sure Git and GitHub are reachable.** The machine that runs Terraform needs the `git` client and HTTPS access to `github.com`.
- **Check the release notes before you move to a newer version.** A newer module version can contain breaking changes, whatever the `source`.

### Example

{{% notice style="info" title="Git source examples for reference" %}}

Use these examples only if you choose to use a Git source. To use the Terraform Registry instead, see the [registry example](#when-the-terraform-registry-is-available-again).

{{% /notice %}}

These examples use `v0.11.0` of the [AVM Storage Account module](https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount). Replace the commit SHA or tag with the release you need.

To use the GitHub repository pinned to the full commit SHA (recommended for Git sources):

```terraform
module "storage_account" {
  # v0.11.0
  source = "git::https://github.com/Azure/terraform-azurerm-avm-res-storage-storageaccount.git?ref=226f9bbefcc9299ad46f6263fc9005edb39a38e5"

  # ... module inputs ...
}
```

You can also pin to the release tag. A tag can move to a different commit:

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

## Where to get help

- For questions about a specific AVM Terraform module, raise an issue in the GitHub repository of that module.
- For questions about HCP Terraform, follow the customer guidance in HashiCorp's [security bulletin](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-15-2026/78844).
