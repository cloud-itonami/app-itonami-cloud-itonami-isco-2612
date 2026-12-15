import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitExhibitRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainOfCustodyHash: {
      displayName: 'ChainOfCustodyHash';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exhibitId: {
      displayName: 'ExhibitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exhibitType: {
      displayName: 'ExhibitType';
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
    isAuthentic: {
      displayName: 'IsAuthentic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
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
   * Registers a new evidentiary exhibit with chain-of-custody hash verification.
   */
  export interface Params {
    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainOfCustodyHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exhibitId: ActionParam.PrimitiveType<'string'>;

    readonly exhibitType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthentic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new evidentiary exhibit with chain-of-custody hash verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitExhibitRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitExhibitRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new evidentiary exhibit with chain-of-custody hash verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"string">} chainOfCustodyHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} exhibitId
 * @param {ActionParam.PrimitiveType<"string">} exhibitType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthentic]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitExhibitRecord extends ActionDefinition<submitExhibitRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitExhibitRecord';
    description: 'Registers a new evidentiary exhibit with chain-of-custody hash verification.';
    displayName: 'Submit Exhibit Record';
    modifiedEntities: {
      ExhibitRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitExhibitRecord.ParamsDefinition;
    rid: 'ri.action.submit-exhibit-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-exhibit-record';

    signatures: submitExhibitRecord.Signatures;
  };
  apiName: 'submitExhibitRecord';
  type: 'action';
  unsanitizedApiName: 'submit-exhibit-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitExhibitRecord: submitExhibitRecord = {
  apiName: 'submitExhibitRecord',
  type: 'action',
  unsanitizedApiName: 'submit-exhibit-record',
  osdkMetadata: $osdkMetadata,
};
