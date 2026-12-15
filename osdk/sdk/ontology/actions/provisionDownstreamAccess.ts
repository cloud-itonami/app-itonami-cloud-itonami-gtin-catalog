import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionDownstreamAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consumerName: {
      displayName: 'ConsumerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    subscriptionTier: {
      displayName: 'SubscriptionTier';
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
   * Registers or updates a downstream retail/e-commerce consumer and assigns a subscription tier for clean product data delivery.
   */
  export interface Params {
    readonly consumerName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly subscriptionTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates a downstream retail/e-commerce consumer and assigns a subscription tier for clean product data delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionDownstreamAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionDownstreamAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates a downstream retail/e-commerce consumer and assigns a subscription tier for clean product data delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consumerName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} subscriptionTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionDownstreamAccess extends ActionDefinition<provisionDownstreamAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionDownstreamAccess';
    description: 'Registers or updates a downstream retail/e-commerce consumer and assigns a subscription tier for clean product data delivery.';
    displayName: 'Provision Downstream Access';
    modifiedEntities: {
      DownstreamConsumer: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionDownstreamAccess.ParamsDefinition;
    rid: 'ri.action.provision-downstream-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-downstream-access';

    signatures: provisionDownstreamAccess.Signatures;
  };
  apiName: 'provisionDownstreamAccess';
  type: 'action';
  unsanitizedApiName: 'provision-downstream-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionDownstreamAccess: provisionDownstreamAccess = {
  apiName: 'provisionDownstreamAccess',
  type: 'action',
  unsanitizedApiName: 'provision-downstream-access',
  osdkMetadata: $osdkMetadata,
};
