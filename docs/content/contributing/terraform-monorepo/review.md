---
title: Review of Terraform Modules
linktitle: Review
description: Terraform Module Review Process for AVM modules in the Azure/avm monorepo
weight: 4
---

The AVM module review is a critical step before an AVM Terraform module gets published to the [Terraform Registry](https://registry.terraform.io/) and made publicly available for customers, partners and wider community to consume and contribute to. It serves as a quality assurance step to ensure that the AVM Terraform module complies with the [Terraform specifications]({{% siteparam base %}}/specs/tf/) of AVM. The below process outlines the steps that both the module owner and module reviewer need to follow.

{{% notice style="important" %}}
A new module is not eligible for review or publication unless it uses AzAPI for every control-plane resource and supported data-plane operation. Reviewers **MUST** reject any AzureRM block that does not implement and document the narrow unsupported data-plane/non-ARM API exception in [TFFR3]({{% siteparam base %}}/spec/TFFR3). Review the root module, submodules, examples/end-to-end tests, Terraform tests, fixtures, and documentation snippets; all supporting control-plane resources must use AzAPI.
{{% /notice %}}

1. The module owner completes the development of the module in a branch in `Azure/avm`.

1. The module owner opens the review pull request in `Azure/avm` with a conventional commit title such as `feat: initial module`, the `minor` label so the first release is `0.1.0`, and an E2E label. All checks on that PR must pass before requesting a review.

1. The module owner assigns the `@Azure/azure-verified-modules-engineering-owners` GitHub team as reviewer on the PR.

1. The module owner leaves the following comment as it is on the module proposal in the [AVM - Module Triage](https://github.com/orgs/Azure/projects/529) project by searching for their module proposal by name there.

    {{% expand title="➕ AVM Terraform Module Review Request" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

I have completed my initial development of the module and I would like to request a review of my module before publishing it to the Terraform Registry. The latest code is in [this pull request](REPLACE WITH URL TO YOUR PR) in Azure/avm and all checks on that PR are passing.

{{< /highlight >}}

    {{% /expand %}}

1. The AVM core team moves the module proposal from "In Development" to "In Review" in the [AVM - Module Triage](https://github.com/orgs/Azure/projects/529) project.

1. The AVM core team will assign a module reviewer who will open an issue in `Azure/avm` titled "AVM-Review: <module path>" and populate it with the below mark down. This template already marks the specs as compliant which are covered by the checks that run on the PR. There are some specs which don't need to be checked at the time of publishing the module therefore they are marked as NA.

    {{% expand title="➕ AVM Terraform Module Review Issue" %}}

{{% include file="static/includes/avm-terraform-monorepo-module-review-template.md" %}}

    {{% /expand %}}


1. The module reviewer can update the Compliance column for specs in line 42 to 47 to `NA`, in case the module being reviewed isn't a pattern module.

1. The module reviewer reviews the code in the PR and leaves comments to request any necessary updates.

1. The module reviewer assigns the AVM-Review issue to the module owner and links it to the review PR so that the issue closes automatically when the PR merges. The module reviewer responds to the module owner's comment on the module proposal with the following

    {{% expand title="➕ AVM Terraform Module Review Initiation Message" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

Thank you for requesting a review of your module. The AVM module review process has been initiated, please perform the **Requested Actions** on the AVM-Review issue in Azure/avm.

{{< /highlight >}}

    {{% /expand %}}

1. The module owner updates the check list and the table in the AVM-Review issue and notifies the module reviewer in a comment.

1. The module reviewer performs the final review and ensures that all checks in the checklist are complete and the specifications table has been updated with no requirements having compliance as 'No'.

1. The module reviewer approves the review PR, and leaves the following comment on the AVM-Review issue.

    {{% expand title="➕ AVM Terraform Module Review Completion Message" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

Thank you for contributing this module and completing the review process per AVM specs. The review PR has been approved and once it is merged this AVM-Review issue will close. A maintainer will then run the release workflow to create version `0.1.0`, and the AVM core team will publish the module to the HashiCorp Terraform Registry. Future versions stay in the 0.x range (e.g., `0.1.1`, `0.2.0`) until the AVM core team notifies you that `1.0.0` is allowed.

**Requested Action**: Once the AVM core team has published the module, please update your [module proposal](REPLACE WITH THE LINK TO THE MODULE PROPOSAL) with the following comment.

"The initial review of this module is complete, and the module has been published to the registry by the AVM core team. Requesting AVM core team to close this module proposal and mark the module available in the module index.
Terraform Registry Link: <REPLACE WITH THE LINK OF THE MODULE IN TERRAFORM REGISTRY>
GitHub Link: <REPLACE WITH THE LINK TO THE MODULE FOLDER IN AZURE/AVM>"

{{< /highlight >}}

    {{% /expand %}}

1. Once the module owner performs the requested action in the previous step, the module reviewer updates the module proposal by performing the following steps:

    - Assign label Status: Module Available :green_circle: to the module proposal.
    - Verify the module's root `metadata.json`, including all approved owners. Correct metadata through a pull request in `Azure/avm` using the [metadata review process]({{% siteparam base %}}/contributing/module-metadata/).
    - Confirm publication to the Terraform Registry. The four-hourly [catalog sync]({{% siteparam base %}}/contributing/module-metadata/#catalog-updates) publishes the module index automatically once the module is published and its metadata is correct. Close the module proposal after the index shows the module as `Available`, which moves it from "In Review" to "Done" in the [AVM - Module Triage](https://github.com/orgs/Azure/projects/529) project.
