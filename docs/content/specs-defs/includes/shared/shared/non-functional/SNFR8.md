---
title: SNFR8 - Module Owner(s) GitHub
description: Module Specification for the Azure Verified Modules (AVM) program
url: /spec/SNFR8
type: default
tags: [
  Class-Resource, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Pattern, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Utility, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Type-NonFunctional, # SINGLE VALUE: this can be "Type-Functional" OR "Type-NonFunctional"
  Category-Contribution/Support, # SINGLE VALUE: this can be "Category-Testing" OR "Category-Telemetry" OR "Category-Contribution/Support" OR "Category-Documentation" OR "Category-CodeStyle" OR "Category-Naming/Composition" OR "Category-Inputs/Outputs" OR "Category-Release/Publishing"
  Language-Bicep, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Language-Terraform, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Severity-MUST, # SINGLE VALUE: this can be "Severity-MUST" OR "Severity-SHOULD" OR "Severity-MAY"
  Persona-Owner, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Lifecycle-Initial, # SINGLE VALUE: this can be "Lifecycle-Initial" OR "Lifecycle-BAU" OR "Lifecycle-EOL"
  Validation-TBD # SINGLE VALUE (PER LANGUAGE): for Bicep, this can be "Validation-BCP/Manual" OR "Validation-BCP/CI/Informational" OR "Validation-BCP/CI/Enforced" and for Terraform, this can be "Validation-TF/Manual" OR "Validation-TF/CI/Informational" OR "Validation-TF/CI/Enforced"
]
priority: 1100
---

## ID: SNFR8 - Category: Contribution/Support - Module Owner(s) GitHub

A module **MUST** have at least one owner recorded in the root `metadata.json` file's `owners` array. Record every approved owner using bare individual handles or qualified handles for approved existing teams; children inherit that ownership. Changes require approval from either metadata code-owner team through the [metadata review process]({{% siteparam base %}}/contributing/module-metadata/).

Every individual owner or co-owner **MUST** be a Microsoft full-time employee (FTE). An [approved Microsoft team]({{% siteparam base %}}/specs/shared/team-definitions/#module-owners) can be the sole owner. Anyone can contribute.

{{% notice style="note" %}}

Module owners **MUST** obtain access through the Entra access package described in [SNFR20]({{% siteparam base %}}/spec/SNFR20).

{{% /notice %}}
