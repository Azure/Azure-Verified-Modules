---
title: BCPNFR25 - Custom module documentation
description: Module Specification for the Azure Verified Modules (AVM) program
url: /spec/BCPNFR25
type: default
tags: [
  Class-Resource, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Pattern, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Utility, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Type-NonFunctional, # SINGLE VALUE: this can be "Type-Functional" OR "Type-NonFunctional"
  Category-Documentation, # SINGLE VALUE: this can be "Category-Testing" OR "Category-Telemetry" OR "Category-Contribution/Support" OR "Category-Documentation" OR "Category-CodeStyle" OR "Category-Naming/Composition" OR "Category-Inputs/Outputs" OR "Category-Release/Publishing"
  Language-Bicep, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Severity-MUST, # SINGLE VALUE: this can be "Severity-MUST" OR "Severity-SHOULD" OR "Severity-MAY"
  Persona-Owner, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Persona-Contributor, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Lifecycle-BAU, # SINGLE VALUE: this can be "Lifecycle-Initial" OR "Lifecycle-BAU" OR "Lifecycle-EOL"
  Validation-TBD # SINGLE VALUE: this can be "Validation-BCP/Manual" OR "Validation-BCP/CI/Informational" OR "Validation-BCP/CI/Enforced"
]
priority: 11030
---

## ID: BCPNFR25 - Category: Documentation - Custom module documentation

Module documentation **SHOULD** always be located in the module's `README.md` file.

{{% notice style="note" %}}

As most of this file's contents are generated based off the module's 'Usage Examples', 'Parameters', etc., custom content can and **must** be placed in a section with the header `## Notes`.
During the file's refresh, this content is temporarily cached and then re-appended to the final document.

For example
```
## Parameters

// Generated content

## Outputs

// Generated content

## Notes

>Custom content<
```

{{% /notice %}}

Any readme content outside the `README.md` file should be kept at a minimum as only this file is automatically linked and accessible by a module's consumer.
