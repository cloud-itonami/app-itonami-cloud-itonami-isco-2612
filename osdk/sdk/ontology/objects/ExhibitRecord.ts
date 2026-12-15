import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArbitrationCase } from './ArbitrationCase.js';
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

export namespace ExhibitRecord {
  export type PropertyKeys =
    | 'caseId'
    | 'chainOfCustodyHash'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'exhibitId'
    | 'exhibitType'
    | 'governanceStatus'
    | 'isAuthentic'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentCase: $SingleLinkAccessor<ArbitrationCase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainOfCustodyHash'
     */
    readonly chainOfCustodyHash: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExhibitId'
     */
    readonly exhibitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExhibitType'
     */
    readonly exhibitType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAuthentic'
     */
    readonly isAuthentic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExhibitRecord, ExhibitRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExhibitRecord.Props = keyof ExhibitRecord.Props,
  > = $Osdk.Instance<ExhibitRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExhibitRecord.Props = keyof ExhibitRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExhibitRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExhibitRecord';
  primaryKeyApiName: 'exhibitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExhibitRecord.ObjectSet;
    props: ExhibitRecord.Props;
    linksType: ExhibitRecord.Links;
    strictProps: ExhibitRecord.StrictProps;
    requiredProps: 'exhibitId';
    apiName: 'ExhibitRecord';
    description: 'An evidentiary exhibit submitted and tracked within a case.';
    displayName: 'Exhibit Record';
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
      parentCase: $ObjectMetadata.Link<ArbitrationCase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'exhibitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainOfCustodyHash'
       */
      chainOfCustodyHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExhibitId'
       */
      exhibitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExhibitType'
       */
      exhibitType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAuthentic'
       */
      isAuthentic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ExhibitRecord';
    status: 'ACTIVE';
    titleProperty: 'exhibitId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExhibitRecord = {
  type: 'object',
  apiName: 'ExhibitRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'exhibitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExhibitRecord',
  },
} satisfies ExhibitRecord & { internalDoNotUseMetadata: { rid: string } } as ExhibitRecord;
