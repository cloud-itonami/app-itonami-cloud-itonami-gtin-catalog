import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGtinAlias {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aliasType: {
      displayName: 'AliasType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkDigitValid: {
      displayName: 'CheckDigitValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    firstSeenAt: {
      displayName: 'FirstSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gtinCode: {
      displayName: 'GtinCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    normalizedGtin: {
      displayName: 'NormalizedGtin';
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
   * Registers a new GTIN/JAN/UPC/EAN barcode alias into the catalog, validating the GS1 mod-10 check digit and linking it to a canonical product identity.
   */
  export interface Params {
    readonly aliasType: ActionParam.PrimitiveType<'string'>;

    readonly checkDigitValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtinCode: ActionParam.PrimitiveType<'string'>;

    readonly normalizedGtin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new GTIN/JAN/UPC/EAN barcode alias into the catalog, validating the GS1 mod-10 check digit and linking it to a canonical product identity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGtinAlias.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGtinAlias.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new GTIN/JAN/UPC/EAN barcode alias into the catalog, validating the GS1 mod-10 check digit and linking it to a canonical product identity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aliasType
 * @param {ActionParam.PrimitiveType<"boolean">} [checkDigitValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gtinCode
 * @param {ActionParam.PrimitiveType<"string">} normalizedGtin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGtinAlias extends ActionDefinition<registerGtinAlias.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGtinAlias';
    description: 'Registers a new GTIN/JAN/UPC/EAN barcode alias into the catalog, validating the GS1 mod-10 check digit and linking it to a canonical product identity.';
    displayName: 'Register GTIN Alias';
    modifiedEntities: {
      GtinAlias: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGtinAlias.ParamsDefinition;
    rid: 'ri.action.register-gtin-alias';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gtin-alias';

    signatures: registerGtinAlias.Signatures;
  };
  apiName: 'registerGtinAlias';
  type: 'action';
  unsanitizedApiName: 'register-gtin-alias';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGtinAlias: registerGtinAlias = {
  apiName: 'registerGtinAlias',
  type: 'action',
  unsanitizedApiName: 'register-gtin-alias',
  osdkMetadata: $osdkMetadata,
};
