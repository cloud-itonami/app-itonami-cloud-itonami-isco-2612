import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderAdjudicationDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionType: {
      displayName: 'DecisionType';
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
    governorApprovalScore: {
      displayName: 'GovernorApprovalScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isBinding: {
      displayName: 'IsBinding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderedDate: {
      displayName: 'RenderedDate';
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
   * Records a decision outcome after governor gate approval, marking the case as decided.
   */
  export interface Params {
    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalScore: ActionParam.PrimitiveType<'double'>;

    readonly isBinding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a decision outcome after governor gate approval, marking the case as decided.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderAdjudicationDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderAdjudicationDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a decision outcome after governor gate approval, marking the case as decided.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} governorApprovalScore
 * @param {ActionParam.PrimitiveType<"boolean">} [isBinding]
 * @param {ActionParam.PrimitiveType<"timestamp">} renderedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderAdjudicationDecision extends ActionDefinition<renderAdjudicationDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderAdjudicationDecision';
    description: 'Records a decision outcome after governor gate approval, marking the case as decided.';
    displayName: 'Render Adjudication Decision';
    modifiedEntities: {
      AdjudicationDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderAdjudicationDecision.ParamsDefinition;
    rid: 'ri.action.render-adjudication-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-adjudication-decision';

    signatures: renderAdjudicationDecision.Signatures;
  };
  apiName: 'renderAdjudicationDecision';
  type: 'action';
  unsanitizedApiName: 'render-adjudication-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderAdjudicationDecision: renderAdjudicationDecision = {
  apiName: 'renderAdjudicationDecision',
  type: 'action',
  unsanitizedApiName: 'render-adjudication-decision',
  osdkMetadata: $osdkMetadata,
};
