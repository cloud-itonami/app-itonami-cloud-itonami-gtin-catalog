import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBrandOwnership {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandName: {
      displayName: 'BrandName';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseTier: {
      displayName: 'LicenseTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerEntity: {
      displayName: 'OwnerEntity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownershipVerifiedAt: {
      displayName: 'OwnershipVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a brand ownership record as independently verified, updating the verification timestamp and enabling downstream identity resolution.
   */
  export interface Params {
    readonly brandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseTier: ActionParam.PrimitiveType<'string'>;

    readonly ownerEntity: ActionParam.PrimitiveType<'string'>;

    readonly ownershipVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a brand ownership record as independently verified, updating the verification timestamp and enabling downstream identity resolution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBrandOwnership.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBrandOwnership.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a brand ownership record as independently verified, updating the verification timestamp and enabling downstream identity resolution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} licenseTier
 * @param {ActionParam.PrimitiveType<"string">} ownerEntity
 * @param {ActionParam.PrimitiveType<"timestamp">} [ownershipVerifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyBrandOwnership extends ActionDefinition<verifyBrandOwnership.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBrandOwnership';
    description: 'Marks a brand ownership record as independently verified, updating the verification timestamp and enabling downstream identity resolution.';
    displayName: 'Verify Brand Ownership';
    modifiedEntities: {
      BrandOwnership: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBrandOwnership.ParamsDefinition;
    rid: 'ri.action.verify-brand-ownership';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-brand-ownership';

    signatures: verifyBrandOwnership.Signatures;
  };
  apiName: 'verifyBrandOwnership';
  type: 'action';
  unsanitizedApiName: 'verify-brand-ownership';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBrandOwnership: verifyBrandOwnership = {
  apiName: 'verifyBrandOwnership',
  type: 'action',
  unsanitizedApiName: 'verify-brand-ownership',
  osdkMetadata: $osdkMetadata,
};
