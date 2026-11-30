---
title: BCPNFR21 - User-defined types - Decorators
description: Module Specification for the Azure Verified Modules (AVM) program
url: /spec/BCPNFR21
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
priority: 11015
---

## ID: BCPNFR21 - User-defined types - Decorators

User-defined types (UDTs) and each of their properties MUST have a `@description()` [decorator](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/user-defined-data-types#decorators).

Apply the secure input requirements in [BCPNFR9]({{% siteparam base %}}/spec/BCPNFR9) to UDT properties as well as parameters. In a composite input that mixes sensitive and non-sensitive data, mark the sensitive `string` properties with `@secure()` at the leaves. An `object` property can also be marked `@secure()` if the entire object is sensitive. Do not mark an object type, property, or parameter that contains non-sensitive properties: marking the whole object also marks those properties as secure.

`@secure()` is supported only on strings and objects, not arrays. For an array of objects, define the secure properties on the item type, not on the array.

UDTs SHOULD also implement applicable constraints such as `minValue`, `maxValue`, `minLength`, and `maxLength` to improve usability.

In this example, the parent marks the `password` property as secure and forwards it to the child's secure `accountPassword` parameter. The `name` property and `accountName` parameter both remain non-secure.

Parent module:

```bicep
@description('The settings for an account.')
type account = {
  @description('The account name.')
  @minLength(1)
  name: string

  @description('The account password.')
  @secure()
  password: string
}

@description('Required. The accounts to configure.')
param accounts account[]

module accountDeployments 'account.bicep' = [for entry in accounts: {
  params: {
    accountName: entry.name
    accountPassword: entry.password
  }
}]
```

Child module inputs (`account.bicep`):

```bicep
@description('Required. The account name.')
param accountName string

@description('Required. The account password.')
@secure()
param accountPassword string
```
