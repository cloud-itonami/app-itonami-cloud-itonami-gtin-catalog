import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-gtin-catalog under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductIdentity = defineObject({
  apiName: "ProductIdentity",
  displayName: "Canonical Product Identity",
  pluralDisplayName: "Canonical Product Identitys",
  description: "The single authoritative product record that all GTIN aliases resolve to; holds the canonical name, brand, and category for a trade item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canonicalName: str(),
    brandOwner: str(),
    categoryCode: str(),
    lastCanonicalizedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGtinAlias = defineObject({
  apiName: "GtinAlias",
  displayName: "GTIN Alias",
  pluralDisplayName: "GTIN Aliases",
  description: "A barcode identifier (GTIN-14, JAN, UPC, EAN) that maps to a canonical product identity; may be a duplicate or variant alias.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtinCode: str(),
    normalizedGtin: str(),
    aliasType: str(),
    checkDigitValid: bool(),
    firstSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandOwnership = defineObject({
  apiName: "BrandOwnership",
  displayName: "Brand Ownership Record",
  pluralDisplayName: "Brand Ownership Records",
  description: "Tracks which entity owns a brand and the delegation or licensing chain for brand rights used in product identity resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    brandName: str(),
    ownerEntity: str(),
    licenseTier: str(),
    ownershipVerifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCanonicalizationPhase = defineObject({
  apiName: "CanonicalizationPhase",
  displayName: "Canonicalization Phase",
  pluralDisplayName: "Canonicalization Phases",
  description: "A discrete phase in the canonicalization pipeline (ingest, validate, deduplicate, resolve, publish) tracked per processing run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordsProcessed: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogGovernorDecision = defineObject({
  apiName: "CatalogGovernorDecision",
  displayName: "Catalog Governor Decision",
  pluralDisplayName: "Catalog Governor Decisions",
  description: "An audit-ledger entry recording a governance decision made by the Product Catalog Governor, such as approving a merge, rejecting an alias, or flagging a conflict.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    isFinal: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDownstreamConsumer = defineObject({
  apiName: "DownstreamConsumer",
  displayName: "Downstream Consumer",
  pluralDisplayName: "Downstream Consumers",
  description: "A retail or e-commerce system that subscribes to clean product data from the catalog service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consumerName: str(),
    subscriptionTier: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGtinAliasResolvesToIdentity = defineLink({
  apiName: "gtinAliasResolvesToIdentity",
  one: {
    object: objGtinAlias,
    metadata: {
      apiName: "gtinAliases",
      displayName: "gtinAliases",
      pluralDisplayName: "gtinAliases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductIdentity,
    metadata: {
      apiName: "resolvedIdentity",
      displayName: "resolvedIdentity",
      pluralDisplayName: "resolvedIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityCarriesBrandOwnership = defineLink({
  apiName: "identityCarriesBrandOwnership",
  one: {
    object: objProductIdentity,
    metadata: {
      apiName: "brandOwnerships",
      displayName: "brandOwnerships",
      pluralDisplayName: "brandOwnerships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandOwnership,
    metadata: {
      apiName: "carriedIdentity",
      displayName: "carriedIdentity",
      pluralDisplayName: "carriedIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGovernsAlias = defineLink({
  apiName: "governorDecisionGovernsAlias",
  one: {
    object: objCatalogGovernorDecision,
    metadata: {
      apiName: "governedAliases",
      displayName: "governedAliases",
      pluralDisplayName: "governedAliases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGtinAlias,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsGovernorDecision = defineLink({
  apiName: "phaseContainsGovernorDecision",
  one: {
    object: objCanonicalizationPhase,
    metadata: {
      apiName: "phaseDecisions",
      displayName: "phaseDecisions",
      pluralDisplayName: "phaseDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogGovernorDecision,
    metadata: {
      apiName: "containingPhase",
      displayName: "containingPhase",
      pluralDisplayName: "containingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityServedToConsumer = defineLink({
  apiName: "identityServedToConsumer",
  one: {
    object: objProductIdentity,
    metadata: {
      apiName: "servedIdentities",
      displayName: "servedIdentities",
      pluralDisplayName: "servedIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDownstreamConsumer,
    metadata: {
      apiName: "consumingIdentity",
      displayName: "consumingIdentity",
      pluralDisplayName: "consumingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGtinAlias = defineCreateObjectAction({
  objectType: objGtinAlias,
  apiName: "register-gtin-alias",
  displayName: "Register GTIN Alias",
  description: "Registers a new GTIN/JAN/UPC/EAN barcode alias into the catalog, validating the GS1 mod-10 check digit and linking it to a canonical product identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtinCode: reqStr(),
    normalizedGtin: reqStr(),
    aliasType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCanonicalizationPhase = defineCreateObjectAction({
  objectType: objCanonicalizationPhase,
  apiName: "run-canonicalization-phase",
  displayName: "Run Canonicalization Phase",
  description: "Initiates or advances a canonicalization phase (ingest, validate, deduplicate, resolve, publish) for a batch of GTIN aliases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objCatalogGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Logs a governance decision (approve-merge, reject-alias, flag-conflict, escalate) made by the Product Catalog Governor into the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBrandOwnership = defineCreateObjectAction({
  objectType: objBrandOwnership,
  apiName: "verify-brand-ownership",
  displayName: "Verify Brand Ownership",
  description: "Marks a brand ownership record as independently verified, updating the verification timestamp and enabling downstream identity resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    brandName: reqStr(),
    ownerEntity: reqStr(),
    licenseTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionDownstreamAccess = defineCreateObjectAction({
  objectType: objDownstreamConsumer,
  apiName: "provision-downstream-access",
  displayName: "Provision Downstream Access",
  description: "Registers or updates a downstream retail/e-commerce consumer and assigns a subscription tier for clean product data delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consumerName: reqStr(),
    subscriptionTier: reqStr(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
