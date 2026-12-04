---
title: Azure Local module testing
description: Guidance for module authors testing against the shared Azure Local environment
---

The shared Azure Local fixture provides a reserved environment for supported module examples. Coordinate fixture access and repository configuration with the AVM maintainers.

{{% notice style="warning" %}}
The integration was added in [Azure/bicep-registry-modules#7679](https://github.com/Azure/bicep-registry-modules/pull/7679) and [Azure/azure-verified-modules-tools#457](https://github.com/Azure/azure-verified-modules-tools/pull/457). Automated Bicep Azure Local E2E requires a stable `Avm.Authoring` package with `BicepWorkflowE2eRuntime` capability 2 or later.
{{% /notice %}}

## Bicep examples

In `Azure/bicep-registry-modules`, the central [`pr-check.yml`](https://github.com/Azure/bicep-registry-modules/blob/3bb2fdafd72e130cccaa1ac39ff738d103e1a59b/.github/workflows/pr-check.yml) workflow routes selected tests for modules listed as `Azure Local` in `.reserved-test-subscriptions.json` to the shared fixture. Coordinate additions to that mapping with maintainers and ensure **every selected E2E test template** is wired to consume the fixture:

- Declare `resourceGroupName`; the workflow supplies a disposable per-run resource group. Do not override it with a different value.
- For the cluster module, declare `hciHostImageReferenceId` and use it as the host image reference.
- For other consumers, declare an object parameter named `preparedHciEnvironment` and use the needed `customLocationResourceId`, `vSwitchName`, and `kubernetesVersion` values in the example. If the template declares `hciHostImageReferenceId`, the workflow supplies that too.

The workflow checks fixture readiness, acquires a consumer lease, and passes these values as parameter overrides. It releases the lease only after cleanup is confirmed; it does not provision the fixture during the PR check.

## Terraform examples

For a supported consumer repository, define the inputs your examples need and publish the repository variable `AVM_AZURE_LOCAL_ENVIRONMENT_ADAPTER`. This version-1 JSON maps Terraform input names to fields in the shared environment projection. For example:

```json
{
  "schemaVersion": 1,
  "terraformVariables": {
    "cluster_resource_id": "clusterResourceId",
    "custom_location_resource_id": "customLocationResourceId"
  }
}
```

Declare each mapped input in every selected example. The centrally managed [`terraform-module.yml`](https://github.com/Azure/azure-verified-modules-tools/blob/1580268dffb6302166fb193ff2524db6b475d8bc/.github/workflows/terraform-module.yml) E2E workflow checks the declarations and supplies the mapped values as `TF_VAR_*` environment variables. Supported projection fields are `subscriptionId`, `tenantId`, `location`, `imageVersionResourceId`, `clusterResourceId`, `customLocationResourceId`, `logicalNetworkResourceId`, `vSwitchName`, and `kubernetesVersion`.

Repository sync activates supported consumers after the adapter and centrally managed `AVM_AZURE_LOCAL_ENVIRONMENT_LOCK` configuration and permissions are available. It publishes the lock and `AVM_AZURE_LOCAL_ENVIRONMENT_MODE` as `consumer`; coordinate this activation with maintainers rather than constructing the lock yourself. Lifecycle and migration repositories retain their existing E2E path; their shared-fixture integration is not yet implemented.

## Validation and end-to-end testing

Follow the [Bicep contribution flow]({{% siteparam base %}}/contributing/bicep/contribution-flow/) or [Terraform contribution flow]({{% siteparam base %}}/contributing/terraform/contribution-flow/) for local validation and the central PR checks. E2E deployments are separate from local `avm pr-check`; use the relevant PR labels to select required or all E2E examples.

For a manual Bicep run, open **Actions > .Module - PR Check**, select the module path, set `runE2E` to `true`, and leave `keepResources` as `false`. Azure Local tests require cleanup. Automatic E2E needs the stable runtime capability described above and a prepared fixture in the reserved subscription.

## Create or recreate the environment

An authorized maintainer can run **Actions > .Platform - Manage reserved Azure Local environment** in `Azure/bicep-registry-modules`. Once [Azure/bicep-registry-modules#7683](https://github.com/Azure/bicep-registry-modules/pull/7683) is merged, the workflow will select the single subscription tagged `Azure Local` in the configured test pool and fail if there are none or more than one.

1. Select `status` to inspect the fixture, or `prepare` to create or prepare it.
1. Select `recreate` to remove the registered fixture resource groups and rebuild the environment. This selection authorizes that destructive operation; do not use it merely to check status.
1. Select `teardown` only when the environment should be removed.

There is no user-facing mode input. The workflow uses the `lifecycle` lease mode for maintenance; E2E consumers use `consumer` mode. Check the workflow result and fixture readiness before running E2E tests.
