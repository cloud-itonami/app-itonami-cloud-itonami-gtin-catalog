<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-gtin-catalog — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtin-cat-v1`
- **Display Name**: GTIN-CATALOG Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `gtinCatalogToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gtinCatalogToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `GtinCatalogSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (GTIN-CATALOG).
- `GtinCatalogConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `GtinCatalogCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting GTIN-CATALOG concepts to external registries.
- `GtinCatalogReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for GTIN-CATALOG.
