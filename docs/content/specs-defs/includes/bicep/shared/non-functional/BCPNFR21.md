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

Apply the secure input requirements in [BCPNFR9]({{% siteparam base %}}/spec/BCPNFR9) to UDT properties as well as parameters. If a UDT has both sensitive and non-sensitive properties, mark each sensitive `string` property with `@secure()`. You can mark an `object` property `@secure()` only if all of its properties are sensitive. Do not mark an object, property, or parameter `@secure()` if it contains any non-sensitive properties, because this marks everything inside it as secure too.

`@secure()` works only on strings and objects, not arrays. For an array of objects, mark the secure properties on the item type, not on the array.

UDTs SHOULD also use constraints such as `minValue`, `maxValue`, `minLength`, and `maxLength` to improve usability.

In this example, the parent marks the `password` property as secure and passes it to the child's secure `accountPassword` parameter. The `name` property and `accountName` parameter both stay non-secure.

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

module accountDeployments 'account.bicep' = [for account in accounts: {
  params: {
    accountName: account.name
    accountPassword: account.password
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
