export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-slv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.slvmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Slv" as const;
export const ONTOLOGY_DISPLAY_NAME = "El Salvador Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for El Salvador's public-sector market-entry compliance, covering DINAC procurement governance, CNR business registration, and tax authority (NIT) obligations under Decreto Legislativo 652 an" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/slv-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegulation": "entityId",
  "BusinessRegistration": "entityId",
  "ProcurementPhase": "entityId",
  "ComplianceActor": "entityId",
  "StatuteFact": "entityId",
  "MarketEntryRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-fact": {
    "objectType": "StatuteFact",
    "primaryKey": "entityId"
  },
  "register-market-entry": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "delegate-compliance-authority": {
    "objectType": "ComplianceActor",
    "primaryKey": "entityId"
  },
  "activate-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "suspend-business-registration": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
