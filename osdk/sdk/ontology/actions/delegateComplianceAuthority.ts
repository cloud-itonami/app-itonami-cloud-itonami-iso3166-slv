import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace delegateComplianceAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorRole: {
      displayName: 'ActorRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityLevel: {
      displayName: 'AuthorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delegationScope: {
      displayName: 'DelegationScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDelegated: {
      displayName: 'IsDelegated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assign or revoke delegated authority for a compliance actor, updating the delegation scope and isDelegated flag.
   */
  export interface Params {
    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly authorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delegationScope: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelegated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or revoke delegated authority for a compliance actor, updating the delegation scope and isDelegated flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: delegateComplianceAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<delegateComplianceAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or revoke delegated authority for a compliance actor, updating the delegation scope and isDelegated flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"integer">} authorityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} delegationScope
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelegated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface delegateComplianceAuthority extends ActionDefinition<delegateComplianceAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'delegateComplianceAuthority';
    description: 'Assign or revoke delegated authority for a compliance actor, updating the delegation scope and isDelegated flag.';
    displayName: 'Delegate Compliance Authority';
    modifiedEntities: {
      ComplianceActor: {
        created: true;
        modified: false;
      };
    };
    parameters: delegateComplianceAuthority.ParamsDefinition;
    rid: 'ri.action.delegate-compliance-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delegate-compliance-authority';

    signatures: delegateComplianceAuthority.Signatures;
  };
  apiName: 'delegateComplianceAuthority';
  type: 'action';
  unsanitizedApiName: 'delegate-compliance-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const delegateComplianceAuthority: delegateComplianceAuthority = {
  apiName: 'delegateComplianceAuthority',
  type: 'action',
  unsanitizedApiName: 'delegate-compliance-authority',
  osdkMetadata: $osdkMetadata,
};
