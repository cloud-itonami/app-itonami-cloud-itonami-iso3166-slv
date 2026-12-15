import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryStatus: {
      displayName: 'EntryStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewDate: {
      displayName: 'LastReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationRef: {
      displayName: 'RegistrationRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update a market-entry registry record for a business registration, computing the initial compliance score.
   */
  export interface Params {
    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryStatus: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a market-entry registry record for a business registration, computing the initial compliance score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a market-entry registry record for a business registration, computing the initial compliance score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryStatus
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewDate]
 * @param {ActionParam.PrimitiveType<"string">} registrationRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntry extends ActionDefinition<registerMarketEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntry';
    description: 'Create or update a market-entry registry record for a business registration, computing the initial compliance score.';
    displayName: 'Register Market Entry';
    modifiedEntities: {
      MarketEntryRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntry.ParamsDefinition;
    rid: 'ri.action.register-market-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry';

    signatures: registerMarketEntry.Signatures;
  };
  apiName: 'registerMarketEntry';
  type: 'action';
  unsanitizedApiName: 'register-market-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntry: registerMarketEntry = {
  apiName: 'registerMarketEntry',
  type: 'action',
  unsanitizedApiName: 'register-market-entry',
  osdkMetadata: $osdkMetadata,
};
