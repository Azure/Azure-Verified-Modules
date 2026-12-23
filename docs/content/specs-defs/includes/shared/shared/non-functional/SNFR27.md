---
title: SNFR27 - In-module external references
description: Module Specification for the Azure Verified Modules (AVM) program
url: /spec/SNFR27
type: default
tags: [
  Class-Resource, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Pattern, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Class-Utility, # MULTIPLE VALUES: this can be "Class-Resource" AND/OR "Class-Pattern" AND/OR "Class-Utility"
  Type-NonFunctional, # SINGLE VALUE: this can be "Type-Functional" OR "Type-NonFunctional"
  Category-Naming/Composition, # SINGLE VALUE: this can be "Category-Testing" OR "Category-Telemetry" OR "Category-Contribution/Support" OR "Category-Documentation" OR "Category-CodeStyle" OR "Category-Naming/Composition" OR "Category-Inputs/Outputs" OR "Category-Release/Publishing"
  Language-Bicep, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Language-Terraform, # MULTIPLE VALUES: this can be "Language-Bicep" AND/OR "Language-Terraform"
  Severity-MUST, # SINGLE VALUE: this can be "Severity-MUST" OR "Severity-SHOULD" OR "Severity-MAY"
  Persona-Owner, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Persona-Contributor, # MULTIPLE VALUES: this can be "Persona-Owner" AND/OR "Persona-Contributor"
  Lifecycle-BAU, # SINGLE VALUE: this can be "Lifecycle-Initial" OR "Lifecycle-BAU" OR "Lifecycle-EOL"
  Validation-TBD # SINGLE VALUE: this can be "Validation-Manual" OR "Validation-CI/Informational" OR "CI/Enforced"
]
priority: 1260
---

## ID: SNFR27 - Category: Composition - In-module external references

Modules **MUST** **not** contain references to external resources that pull in data at runtime unless the data source or external reference is explicitly passed to the module via a parameter or variable.

For example, you may not have a hardcoded reference to a custom Azure Container Registry `<regName>.azurecr.io` that pulls in an image for deploying a container app like `image: '${registryName}.azurecr.io/${repositoryName}:${imageVersion}'`.

This requirement applies to any external reference that can retrieve and execute or use content while the module is being deployed, including external scripts, templates, data sources, or remote modules. Module consumers **MUST** be able to review and control these references, preventing bad actors from silently injecting malicious code or data into a deployment. This also reduces the risk of a module breaking due to a stale/removed reference.

