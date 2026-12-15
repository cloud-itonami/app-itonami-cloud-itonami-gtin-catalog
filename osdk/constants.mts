export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-gtin-catalog" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-cat-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtincatalogcanonicalization" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGtinCatalog" as const;
export const ONTOLOGY_DISPLAY_NAME = "GTIN Catalog Canonicalization" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent product master-data service that canonicalizes GTIN/JAN/UPC/EAN aliases to one product identity, resolves brand ownership, and serves clean product data to downstream retai" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gtin-catalog-canonicalization-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductIdentity": "entityId",
  "GtinAlias": "entityId",
  "BrandOwnership": "entityId",
  "CanonicalizationPhase": "entityId",
  "CatalogGovernorDecision": "entityId",
  "DownstreamConsumer": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-gtin-alias": {
    "objectType": "GtinAlias",
    "primaryKey": "entityId"
  },
  "run-canonicalization-phase": {
    "objectType": "CanonicalizationPhase",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "CatalogGovernorDecision",
    "primaryKey": "entityId"
  },
  "verify-brand-ownership": {
    "objectType": "BrandOwnership",
    "primaryKey": "entityId"
  },
  "provision-downstream-access": {
    "objectType": "DownstreamConsumer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
