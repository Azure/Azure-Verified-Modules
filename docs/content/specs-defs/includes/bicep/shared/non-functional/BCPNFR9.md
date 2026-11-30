---
title: BCPNFR9 - Inputs - Decorators
description: Module Specification for the Azure Verified Modules (AVM) program
url: /spec/BCPNFR9
type: default
tags: [
  Class-Resource, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Pattern, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Utility, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Type-NonFunctional, # SINGLE VALUE: this can be "Type-Functional" OR "Type-NonFunctional"
  Category-Inputs/Outputs, # SINGLE VALUE: this can be "Category-Testing" OR "Category-Telemetry" OR "Category-Contribution/Support" OR "Category-Documentation" OR "Category-CodeStyle" OR "Category-Naming/Composition" OR "Category-Inputs/Outputs" OR "Category-Release/Publishing"
  Language-Bicep, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Severity-MUST, # SINGLE VALUE: this can be "Severity-MUST" OR "Severity-SHOULD" OR "Severity-MAY"
  Persona-Owner, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Persona-Contributor, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Lifecycle-BAU, # SINGLE VALUE: this can be "Lifecycle-Initial" OR "Lifecycle-BAU" OR "Lifecycle-EOL"
  Validation-TBD # SINGLE VALUE: this can be "Validation-Manual" OR "Validation-CI/Informational" OR "CI/Enforced"
]
priority: 11011
---

## ID: BCPNFR9 - Inputs - Decorators

Input parameters MUST have a `@description()` [decorator](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters#use-decorators). Sensitive string parameters and parameters whose entire object value is sensitive MUST have `@secure()`. For objects with a mix of sensitive and non-sensitive properties or arrays of objects with sensitive properties, follow [BCPNFR21]({{% siteparam base %}}/spec/BCPNFR21).

When a module forwards an input to an `@secure()` child module parameter, an `@secure()` property of a child module input, or a secure resource property, the source parameter or property MUST be marked `@secure()`. This applies at every deployment boundary: securing only the last input leaves the value unprotected in earlier deployments. Conversely, values marked `@secure()` MUST NOT be passed to non-secure module or resource inputs. Keep non-sensitive values unmarked so they can be passed to non-secure inputs.

The Bicep linter rules [`use-secure-value-for-secure-inputs`](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/linter-rule-use-secure-value-for-secure-inputs) and `no-secure-values-in-insecure-inputs` report these mismatches as warnings in Bicep versions that include the relevant checks. Apply this requirement even if the version used by AVM CI does not yet report a mismatch.

Further, input parameters SHOULD implement decorators like `allowed`, `minValue`, `maxValue`, `minLength` & `maxLength` (and others if available) as they have a big positive impact on the module's usability.

```bicep
@description('Optional. The threshold of your resource.')
@minValue(1)
@maxValue(10)
param threshold: int?
@description('Required. The SKU of your resource.')
@allowed([
'Basic'
'Premium'
'Standard'
])
param sku string
```
