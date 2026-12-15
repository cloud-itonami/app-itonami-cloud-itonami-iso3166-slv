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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-slv under ADR-2608130100 and ADR-0093.",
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

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A statutory instrument governing public-sector procurement in El Salvador, such as Decreto Legislativo 652 (Ley de Compras Públicas) or its predecessor Decreto Legislativo 868 (LAC",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decreeNumber: str(),
    officialGazetteId: str(),
    enactedDate: ts(),
    isCurrent: bool(),
    repealedByDecree: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business Registration",
  pluralDisplayName: "Business Registrations",
  description: "A commercial registration record filed with the Centro Nacional de Registros (CNR) under the Código de Comercio (Decreto Legislativo 671).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nitNumber: str(),
    commercialName: str(),
    registrationDate: ts(),
    isActive: bool(),
    legalForm: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A defined phase in the public-sector procurement lifecycle as established by Ley de Compras Públicas, such as publication, bidding, evaluation, or award.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceActor = defineObject({
  apiName: "ComplianceActor",
  displayName: "Compliance Actor",
  pluralDisplayName: "Compliance Actors",
  description: "A governed public-sector entity or officer responsible for a specific compliance obligation, such as a DINAC procurement officer or a CNR registrar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorRole: str(),
    authorityLevel: int(),
    delegationScope: str(),
    isDelegated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteFact = defineObject({
  apiName: "StatuteFact",
  displayName: "Statute Fact",
  pluralDisplayName: "Statute Facts",
  description: "A verified legal fact extracted from El Salvador's statutory corpus, used to ground compliance rules and prevent hallucinated legal citations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factText: str(),
    sourceDecree: str(),
    verificationStatus: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "A registry record tracking an entity's market-entry status and compliance posture within El Salvador's public-sector procurement framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationRef: str(),
    entryStatus: str(),
    complianceScore: dbl(),
    lastReviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegulatesProcurementPhase = defineLink({
  apiName: "regulatesProcurementPhase",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governingRegulation",
      displayName: "governingRegulation",
      pluralDisplayName: "governingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldsBusinessRegistration = defineLink({
  apiName: "holdsBusinessRegistration",
  one: {
    object: objComplianceActor,
    metadata: {
      apiName: "registeredEntities",
      displayName: "registeredEntities",
      pluralDisplayName: "registeredEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "holdingActor",
      displayName: "holdingActor",
      pluralDisplayName: "holdingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourcesStatuteFact = defineLink({
  apiName: "sourcesStatuteFact",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "derivedFacts",
      displayName: "derivedFacts",
      pluralDisplayName: "derivedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteFact,
    metadata: {
      apiName: "sourceRegulation",
      displayName: "sourceRegulation",
      pluralDisplayName: "sourceRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksMarketEntry = defineLink({
  apiName: "tracksMarketEntry",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOverseesComplianceActor = defineLink({
  apiName: "overseesComplianceActor",
  one: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "assignedActors",
      displayName: "assignedActors",
      pluralDisplayName: "assignedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceActor,
    metadata: {
      apiName: "overseeingRegistry",
      displayName: "overseeingRegistry",
      pluralDisplayName: "overseeingRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatuteFact = defineCreateObjectAction({
  objectType: objStatuteFact,
  apiName: "verify-statute-fact",
  displayName: "Verify Statute Fact",
  description: "Re-verify a statute fact against the current Diario Oficial source and update the verification status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factText: reqStr(),
    sourceDecree: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntry = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "register-market-entry",
  displayName: "Register Market Entry",
  description: "Create or update a market-entry registry record for a business registration, computing the initial compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationRef: reqStr(),
    entryStatus: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDelegateComplianceAuthority = defineCreateObjectAction({
  objectType: objComplianceActor,
  apiName: "delegate-compliance-authority",
  displayName: "Delegate Compliance Authority",
  description: "Assign or revoke delegated authority for a compliance actor, updating the delegation scope and isDelegated flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorRole: reqStr(),
    authorityLevel: reqInt(),
    delegationScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "activate-procurement-phase",
  displayName: "Activate Procurement Phase",
  description: "Transition a procurement phase to active status within its governing regulation lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseLabel: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendBusinessRegistration = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "suspend-business-registration",
  displayName: "Suspend Business Registration",
  description: "Mark a business registration as inactive and propagate the suspension to associated market-entry registry records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nitNumber: reqStr(),
    commercialName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
