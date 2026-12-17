---
title: AVM Issue Triage
description: Issue Triage description for the Azure Verified Modules (AVM) repository
---

## "AVM Core Team Triage" Explained

This page provides guidance for members of the **AVM Core Team** on how to **triage module proposals** and **generic issues** filed in the [AVM repository](https://aka.ms/AVM/repo), as well as how to manage these GitHub issues throughout their lifecycle.

During the AVM Core Team Triage step, the following will be checked, completed and actioned by the AVM Core Team during their triage calls (which are currently twice per week).

{{% notice style="note" %}}
Every module needs a module proposal to be created in the AVM repository.
{{% /notice %}}

{{% notice style="tip" %}}
During the triage process, the AVM Core Team should also check the status of following queries:

- Open items that **need triaging**: <a href="https://aka.ms/AVM/NeedsTriage">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp;</a>
  - Bicep items (that need triaging): <a href="https://aka.ms/AVM/NeedsTriageBicep">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#1D73B3;color:white;">Language: Bicep 💪</mark>&nbsp;&nbsp;&&nbsp;&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp;</a>
  - Terraform items (that need triaging): <a href="https://aka.ms/AVM/NeedsTriageTerraform">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#7740B6;color:white;">Language: Terraform 🌐</mark>&nbsp;&nbsp;&&nbsp;&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp;</a>
- Open items that **need triaging AND aren't being triaged yet**: <a href="https://aka.ms/AVM/NeedsTriageButNotInTriage">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp;&nbsp; & **NOT** &nbsp;&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#E4E669;">Status: In Triage 🔍</mark>&nbsp;</a>
- Open items that **need attention**: <a href="https://aka.ms/AVM/NeedsAttention">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#E99695;">Needs: Attention 👋</mark>&nbsp;</a>
- Open items that **need owners**: <a href="https://aka.ms/AVM/NeedsModuleOwner">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FF0019;color:white;">Needs: Module Owner 📣</mark>&nbsp;</a>
- Open items with **no recent activity**: <a href="https://aka.ms/AVM/NoRecentActivity">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#808080;color:white;">Status: No Recent Activity 💤</mark>&nbsp;</a>
- Open **question/feedback** items: <a href="https://aka.ms/AVM/QuestionsFeedback">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#CB6BA2;color:white;">Type: Question/Feedback 🙋‍♀️</mark>&nbsp;</a>
- Open items with **long term** status: <a href="https://aka.ms/AVM/StatusLongTerm">&nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#B60205;color:white;">Status: long-term ⏳</mark>&nbsp;</a>
- Open items that are <a href="https://aka.ms/AVM/NotInAProject">**not in a project**</a>.

{{% /notice %}}

## Module Proposal triage

An issue is considered to be a module proposal if

- it was opened through the "[New AVM Module Proposal 📝](https://aka.ms/avm/moduleproposal)" template,
- it has the labels of &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; and &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#ADD8E6;">Type: New Module Proposal 💡</mark>&nbsp; applied to it, and
- it is assigned to the "[AVM - Module Triage](https://github.com/orgs/Azure/projects/529)" GitHub project.

Follow these steps to triage a module proposal:

1. Add the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#E4E669;">Status: In Triage 🔍</mark>&nbsp; label to indicate you're in the process of triaging the issue.
2. Check module proposal issue/form:
    - Check the [Bicep]({{% siteparam base %}}/indexes/bicep/) or [Terraform]({{% siteparam base %}}/indexes/terraform/) module indexes for the proposed module to make sure it is not already available or being worked on.
    - Ensure the module's details are correct as per specifications - [naming]({{% siteparam base %}}/spec/RMNFR1), [classification]({{% siteparam base %}}/specs/shared/module-classifications/) (resource/pattern) etc.
    - Check if the module is added to the "`Proposed`" column on the [AVM - Modules Triage](https://aka.ms/avm/moduletriage) GitHub project board.
    - If there's any additional clarification needed, contact the requestor through comments (using their GH handle) or internal channels - for Microsoft FTEs only! You can look them up by their name or using the Microsoft Open Source Management Portal's People finder: "[Linked people across Microsoft organizations](https://repos.opensource.microsoft.com/people?q=)". Make sure you capture any decisions regarding the module in the comments section.
    - Make adjustments to the module's name/classification as needed.
    - Change the name of the issue to reflect the module's name, i.e.,
      - After the "[Module Proposal]:" prefix, change the issues name to the module's approved name between backticks, i.e., \` and \`, e.g., `avm/res/sql/managed-instance` for a Bicep module, or `avm-res-compute-virtualmachine` for a Terraform module.
      - Example:
        - "[Module Proposal]: `avm/res/sql/managed-instance`"
        - "[Module Proposal]: `avm-res-sql-managedinstance`"
    - Check if the GitHub Policy Service Bot has correctly applied the module language label: &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#1D73B3;color:white;">Language: Bicep 💪</mark>&nbsp; or &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#7740B6;color:white;">Language: Terraform 🌐</mark>&nbsp;
3. Apply relevant labels

    - Module classification (resource/pattern/utility): &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#D3D3D3;">Class: Resource Module 📦</mark>&nbsp;, &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#A9A9A9;">Class: Pattern Module 📦</mark>&nbsp; or &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#CAD1DE;">Class: Utility Module 📦</mark>&nbsp;

### Triaging pattern modules

As part of the triage of pattern modules, the following points need to be considered/clarified with the module requestor:

- Shouldn't this be a resource module? What makes it a pattern - e.g., does it deploy multiple resources?
- What is it for? What problem does it fix or provides a solution for?
- What is/isn't part of it? Which resource and/or pattern modules are planned to be leveraged in it? Provide a list of resources that would be part of the planned module.
- Where is it coming from/what's backing it - e.g., Azure Architecture Center (AAC), community request, customer example. Provide an architectural diagram and related documentation if possible - or a pointer to these if they are publicly available.
- Don't let the module's scope to grow too big, split it up to multiple smaller ones that are more maintainable - e.g., hub & spoke networking should should be split to a generic hub networking and multiple workload specific spoke networking patterns.
- The module's name should be as descriptive as possible.
- Adopt strict name-to-scope mapping - e.g., hub & spoke networking shouldn't deploy monitoring.

### Checking owner eligibility

Anyone can propose a module. For each incoming owner, the proposal or metadata reviewer checks that the volunteer is a Microsoft full-time employee (FTE). Use the [Microsoft people lookup](https://repos.opensource.microsoft.com/people?q=). GitHub membership alone does not establish eligibility. Reuse a recorded check for the same change. Keep employment details private.

- Accept **Yes** on the proposal form, a volunteer's own issue or pull request comment, or their pull request adding themselves. Do not request a second confirmation.
- A nomination is not an offer. Wait for the nominee to volunteer before adding them.
- An approved Microsoft team can own a module without a named co-owner. For a new team assignment, verify that the volunteer is an FTE on that team.
- If eligibility is unclear, leave the decision pending. Non-FTEs can contribute but cannot own or co-own a module.

{{< mermaid zoom="false" >}}
flowchart TD
    A[Module proposal] --> B{Someone volunteered?}
    B -->|No| C[Look for an owner]
    B -->|Yes| D{Microsoft FTE?}
    D -->|No| C
    D -->|Unclear| E[Hold ownership decision]
    D -->|Yes| F[Continue proposal review]
    F -->|Approved| G[Record owners in root metadata]
{{< /mermaid >}}

### Scenario 1: Requestor doesn't want to / can't be module owner

1. Keep `Needs: Module Owner` on the proposal if nobody eligible has volunteered, even if the author nominated someone. If the bot assigned an ineligible volunteer, unassign them and remove `Status: Owners Identified` first.
1. Move the issue to `Looking for owners` on the [Module Triage board](https://aka.ms/avm/moduletriage).
1. For an approved proposal, comment with `#RFRC` to request repository creation. Keep the proposal open for volunteers.
1. When someone volunteers in a comment, follow [scenario 2](#scenario-2-requestor-wants-to-and-can-become-module-owner).

### Scenario 2: Requestor wants to and can become module owner

The bot assigns the proposal to an author who selects **Yes** and adds `Status: Owners Identified`. This does not verify eligibility or approve development.

1. [Check each volunteer's eligibility](#checking-owner-eligibility). If nobody qualifies, follow [scenario 1](#scenario-1-requestor-doesnt-want-to--cant-be-module-owner).
1. Once the core team approves the proposal:
    - Assign the issue to the eligible volunteer.
    - Move the issue into the "`In development`" column on the [AVM - Modules Triage](https://aka.ms/avm/moduletriage) GitHub Project board.
    - If nobody has requested repository creation yet, comment with `#RFRC`.
    - Make sure the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBEF2A;">Status: Owners Identified 🤘</mark>&nbsp; label is added to the issue.
      - If applied earlier, remove the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FF0019;color:white;">Needs: Module Owner 📣</mark>&nbsp; label from the issue.
    - Remove the labels of &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; and &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#E4E669;">Status: In Triage 🔍</mark>&nbsp; to indicate you're done with triaging the issue.
1. Keep the approved name, description, and owners in the proposal issue, then record the supported fields through a [metadata pull request]({{% siteparam base %}}/contributing/module-metadata/). Metadata may be created before the module source exists; the module stays `Proposed` until it is published.
1. Send the applicable development instructions. No acceptance reply is required.

{{% expand title="➕ Development instructions for Bicep module owners" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

{{% include file="/static/includes/msg-final-conf-new-prop-mod-owners-bicep.md" %}}

{{< /highlight >}}

{{% /expand %}}

{{% expand title="➕ Development instructions for Terraform module owners" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

{{% include file="/static/includes/msg-final-conf-new-prop-mod-owners-tf.md" %}}

{{< /highlight >}}

{{% /expand %}}

{{% notice style="important" %}}

Owners must obtain [contributor access]({{% siteparam base %}}/spec/SNFR20) separately. The AVM core team can help with test environment permissions. Metadata does not grant access.

{{% /notice %}}

## Post-Development issue management

Once module is developed and `v0.1.0` has been published to the relevant registry

1. Assign the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#C8E6C9;">Status: Module Available 🟢</mark>&nbsp; label to the issue.
2. Move the issue into "`Done`" column in [AVM - Modules Triage](https://aka.ms/avm/moduletriage) GitHub Project.
1. Confirm that the module metadata and registry publication are correct. The four-hourly [catalog sync]({{% siteparam base %}}/contributing/module-metadata/#catalog-updates) then publishes the module index. Submit any metadata corrections to the module repository. For Bicep, verify that [module list sync](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-module-list-sync.yml) adds the new top-level module to the issue-template dropdown after catalog publication.
4. When all development actions are complete and confirmed
    1. **In case of Bicep modules** - Close the module proposal issue with the following message:

        {{% expand title="➕ Closing remarks for the Owner(s) of a Published Bicep Module" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="" >}}

{{% include file="/static/includes/msg-final-reply-new-prop-mod-owners-bicep.md" %}}

{{< /highlight >}}

{{% /expand %}}

    2. **In case of Terraform modules** - Close the issue.

{{% notice style="important" %}}

- The Module Proposal issue **MUST remain open** until the module is fully developed, tested and published to the relevant registry.
- Do NOT close the issue before the successful publication is confirmed!
- Once the module is fully developed, tested and published to the relevant registry, and the Module Proposal issue was closed, it **MUST remain closed**.

{{% /notice %}}

## Changing module owners

For an existing module, submit a [pull request to the root `metadata.json`]({{% siteparam base %}}/contributing/module-metadata/#ownership-changes). No issue or advance agreement is required to volunteer. Leave closed proposals closed.

{{< mermaid zoom="false" >}}
flowchart TD
    A[Adopt, co-own or transfer] --> B[Submit root metadata.json pull request]
    B --> C[Check new owners and any removals during review]
    C -->|Approved| D[Merge to change ownership]
    C -->|Unresolved| E[Hold the change]
{{< /mermaid >}}

### Adding or removing co-owners

Add yourself to `owners` to co-own a module. Reviewers [check incoming owners](#checking-owner-eligibility) and [verify removals]({{% siteparam base %}}/contributing/module-metadata/#add-remove-or-transfer-owners). Keep all continuing owners.

### Orphaned modules

#### When a module becomes orphaned

If the last owner leaves without a replacement, [set `owners` to an empty array]({{% siteparam base %}}/contributing/module-metadata/#orphan-a-module). The [module index]({{% siteparam base %}}/indexes/) shows the published, non-deprecated module as `Orphaned` after sync.

Keep module issues in the usual module repository. For questions about why a module has no owner, use [AVM Question/Feedback](https://github.com/Azure/Azure-Verified-Modules/issues/new?template=1_question_feedback.yml). See [module support]({{% siteparam base %}}/help-support/module-support/#orphaned-modules).

#### When a new owner is identified

To [adopt an orphaned module]({{% siteparam base %}}/contributing/module-metadata/#adopt-an-orphaned-module), submit a pull request adding yourself to `owners`. No separate comment or confirmation is needed.

### Hot swapping module owners

For a direct transfer, [add the incoming owners and remove the departing owners in one pull request]({{% siteparam base %}}/contributing/module-metadata/#add-remove-or-transfer-owners). The module stays owned throughout.

## Deprecated modules

### When a module becomes deprecated

If a module meets the criteria described in the "[Deprecated Modules]({{% siteparam base %}}/specs/shared/module-lifecycle/#4-deprecated-modules)" chapter, the module is considered to be deprecated and the below steps must be performed.

**Language agnostic steps**

1. Submit a "deprecated module" issue by using the "[Deprecate AVM Module 🔴](https://aka.ms/avm/DeprecatedModule)" issue template.
2. Make sure the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; and the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#000000;color:white;">Status: Module Deprecated 🔴</mark>&nbsp; labels are assigned to the issue and it is assigned to the "[AVM - Module Triage](https://github.com/orgs/Azure/projects/529)" GitHub project.
1. Record the approved deprecation decision in the issue and complete the language-specific steps below. Do not clear owners to deprecate a module or add a lifecycle/status field to `metadata.json`.

**Bicep specific steps**

4. Update the module and connected files as per the below guidelines:
    1. Place the information notice - with the text below - in an `DEPRECATED.md` file, in the module's root.
    1. Run [`avm docs`]({{% siteparam base %}}/contributing/bicep/contribution-flow/#update-generated-files-after-editing) from the module directory. This regenerates only `README.md` and puts the `DEPRECATED.md` notice in its header without compiling `main.json`.
    1. Make sure the content of the `DEPRECATED.md` file is displayed in the `README.md` in its header (right after the title).
    1. Add the the notice `NOTE: This is the last published version and the module has since been deprecated.` to the top-most `### Changes` section of the module's `CHANGELOG.md` file
    1. Submit a Pull Request. No workflow changes are needed; the shared [PR check](https://github.com/Azure/bicep-registry-modules/blob/main/.github/workflows/pr-check.yml) and [release](https://github.com/Azure/bicep-registry-modules/blob/main/.github/workflows/release.yml) workflows have no per-module files, and this change does not create a module release.

Deprecating a module does not require editing `CODEOWNERS` or deleting a GitHub team. BRM has no per-module code-owner entries; `/avm/` intentionally has no owners, while `metadata.json` remains protected by its own code-owner rule.

**Terraform specific steps**

4. Place the information notice - with the text below - in the `README.md` file, in the module's root.
5. Archive the module's repository on GitHub.

**Catalog publication**

The catalog derives `Deprecated` from Bicep's `DEPRECATED.md` or Terraform's repository `archived` flag. Complete the retirement steps; the four-hourly [catalog sync]({{% siteparam base %}}/contributing/module-metadata/#catalog-updates) then publishes the change.

A Bicep marker applies to that module and all its descendants. A root marker therefore covers every child; a child marker leaves its parent and siblings unaffected. Terraform archival applies to all module entries in the repository.

A module deprecated before it was ever published to the registry is removed from the indexes rather than listed as `Deprecated`.

Catalog publication does not perform the required notices or Terraform repository archival. After a top-level Bicep deprecation is published, verify that [module list sync](https://github.com/Azure/azure-verified-modules-tools/blob/main/.github/workflows/repository-management-module-list-sync.yml) removes it from the issue-template dropdown instead of editing the list by hand.

**Deprecation information notice** (to be place in the module's repository as described above)

{{% expand title="➕ Deprecated module indicators" %}}

{{< highlight lineNos="false" type="markdown" wrap="true" title="DEPRECATED.md" >}}

{{% include file="/static/includes/deprecated-module-notice.md" %}}

{{< /highlight >}}

{{% /expand %}}

## General feedback/question, documentation update and other standard issues

An issue is a "General Question/Feedback ❔" if it was opened through the ["General Question/Feedback ❔"](https://github.com/Azure/Azure-Verified-Modules/issues/new?template=1_question_feedback.yml) issue template, and has the labels of &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#CB6BA2;color:white;">Type: Question/Feedback 🙋‍♀️</mark>&nbsp; and &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; applied to it.

An issue is a "AVM Documentation Update 📘" if it was opened through the ["AVM Documentation Update 📘"](https://github.com/Azure/Azure-Verified-Modules/issues/new?template=documentation_update.yml) issue template, and has the labels of &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#0075CA;color:white;">Type: Documentation 📄</mark>&nbsp; and &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; applied to it.

An issue is considered to be a "standard issue" or "blank issue" if it was opened without using an issue template, and hence it does **NOT** have any labels assigned, OR only has the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FBCA04;">Needs: Triage 🔍</mark>&nbsp; label assigned.

When triaging the issue, consider adding one of the following labels as fits:

- &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#0075CA;color:white;">Type: Documentation 📄</mark>&nbsp;
- &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#A2EEEF;">Type: Feature Request ➕</mark>&nbsp;
- &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#D73A4A;color:white;">Type: Bug 🐛</mark>&nbsp;
- &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#FFFF00;">Type: Security Bug 🔒</mark>&nbsp;

To see the full list of available labels, please refer to the [GitHub Repo Labels]({{% siteparam base %}}/spec/SNFR23) section.

{{% notice style="note" %}}

If an intended module proposal was mistakenly opened as a "General Question/Feedback ❔" or other standard issue, and hence, it doesn't have the &nbsp;<mark style="background-image:none;white-space: nowrap;background-color:#ADD8E6;">Type: New Module Proposal 💡</mark>&nbsp; label associated to it, a new issue **MUST** be created using the "New AVM Module Proposal 📝" [issue template](https://aka.ms/avm/moduleproposal). The mistakenly created "General Question/Feedback ❔" or other standard issue **MUST** be closed.

{{% /notice %}}
