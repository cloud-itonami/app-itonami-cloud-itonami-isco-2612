import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernorGateCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateCheckId: {
      displayName: 'GateCheckId';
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
    hardConstraintViolated: {
      displayName: 'HardConstraintViolated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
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
   * Runs the independent ArbitrationGovernor evaluation against the current actor run state.
   */
  export interface Params {
    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCheckId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardConstraintViolated: ActionParam.PrimitiveType<'boolean'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the independent ArbitrationGovernor evaluation against the current actor run state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernorGateCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernorGateCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the independent ArbitrationGovernor evaluation against the current actor run state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateCheckId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hardConstraintViolated
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernorGateCheck extends ActionDefinition<executeGovernorGateCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernorGateCheck';
    description: 'Runs the independent ArbitrationGovernor evaluation against the current actor run state.';
    displayName: 'Execute Governor Gate Check';
    modifiedEntities: {
      GovernorGateCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernorGateCheck.ParamsDefinition;
    rid: 'ri.action.execute-governor-gate-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governor-gate-check';

    signatures: executeGovernorGateCheck.Signatures;
  };
  apiName: 'executeGovernorGateCheck';
  type: 'action';
  unsanitizedApiName: 'execute-governor-gate-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernorGateCheck: executeGovernorGateCheck = {
  apiName: 'executeGovernorGateCheck',
  type: 'action',
  unsanitizedApiName: 'execute-governor-gate-check',
  osdkMetadata: $osdkMetadata,
};
