import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArbitrationActorRun } from './ArbitrationActorRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GovernorGateCheck {
  export type PropertyKeys =
    | 'checkTimestamp'
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationRequired'
    | 'executionMode'
    | 'gateCheckId'
    | 'governanceStatus'
    | 'hardConstraintViolated'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentRun: $SingleLinkAccessor<ArbitrationActorRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckTimestamp'
     */
    readonly checkTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EscalationRequired'
     */
    readonly escalationRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateCheckId'
     */
    readonly gateCheckId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HardConstraintViolated'
     */
    readonly hardConstraintViolated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GovernorGateCheck, GovernorGateCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorGateCheck.Props = keyof GovernorGateCheck.Props,
  > = $Osdk.Instance<GovernorGateCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorGateCheck.Props = keyof GovernorGateCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorGateCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorGateCheck';
  primaryKeyApiName: 'gateCheckId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorGateCheck.ObjectSet;
    props: GovernorGateCheck.Props;
    linksType: GovernorGateCheck.Links;
    strictProps: GovernorGateCheck.StrictProps;
    requiredProps: 'gateCheckId';
    apiName: 'GovernorGateCheck';
    description: 'An independent governance evaluation performed by the ArbitrationGovernor before a decision is committed.';
    displayName: 'Governor Gate Check';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentRun: $ObjectMetadata.Link<ArbitrationActorRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateCheckId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckTimestamp'
       */
      checkTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EscalationRequired'
       */
      escalationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateCheckId'
       */
      gateCheckId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HardConstraintViolated'
       */
      hardConstraintViolated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GovernorGateCheck';
    status: 'ACTIVE';
    titleProperty: 'gateCheckId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorGateCheck = {
  type: 'object',
  apiName: 'GovernorGateCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateCheckId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorGateCheck',
  },
} satisfies GovernorGateCheck & { internalDoNotUseMetadata: { rid: string } } as GovernorGateCheck;
