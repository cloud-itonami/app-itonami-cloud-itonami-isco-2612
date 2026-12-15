import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2612 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objArbitrationCase = defineObject({
  apiName: "ArbitrationCase",
  displayName: "Arbitration Case",
  pluralDisplayName: "Arbitration Cases",
  description: "A dispute case submitted to the independent arbitration practice for adjudication.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    disputeType: str(),
    filingDate: ts(),
    status: str(),
    priorityLevel: int(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHearingSession = defineObject({
  apiName: "HearingSession",
  displayName: "Hearing Session",
  pluralDisplayName: "Hearing Sessions",
  description: "A scheduled or completed hearing within an arbitration case.",
  primaryKeyPropertyApiName: "hearingId",
  titlePropertyApiName: "hearingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hearingId: str(),
    scheduledDate: ts(),
    durationMinutes: int(),
    transcriptRef: str(),
    isCompleted: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExhibitRecord = defineObject({
  apiName: "ExhibitRecord",
  displayName: "Exhibit Record",
  pluralDisplayName: "Exhibit Records",
  description: "An evidentiary exhibit submitted and tracked within a case.",
  primaryKeyPropertyApiName: "exhibitId",
  titlePropertyApiName: "exhibitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    exhibitId: str(),
    exhibitType: str(),
    chainOfCustodyHash: str(),
    submissionDate: ts(),
    isAuthentic: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdjudicationDecision = defineObject({
  apiName: "AdjudicationDecision",
  displayName: "Adjudication Decision",
  pluralDisplayName: "Adjudication Decisions",
  description: "The final or interim decision rendered in an arbitration case.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    renderedDate: ts(),
    governorApprovalScore: dbl(),
    isBinding: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArbitrationActorRun = defineObject({
  apiName: "ArbitrationActorRun",
  displayName: "Arbitration Actor Run",
  pluralDisplayName: "Arbitration Actor Runs",
  description: "A single execution of the langgraph state-graph pipeline for a case.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    currentState: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    isInterrupted: bool(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateCheck = defineObject({
  apiName: "GovernorGateCheck",
  displayName: "Governor Gate Check",
  pluralDisplayName: "Governor Gate Checks",
  description: "An independent governance evaluation performed by the ArbitrationGovernor before a decision is committed.",
  primaryKeyPropertyApiName: "gateCheckId",
  titlePropertyApiName: "gateCheckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateCheckId: str(),
    checkTimestamp: ts(),
    complianceScore: dbl(),
    hardConstraintViolated: bool(),
    escalationRequired: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasHearing = defineLink({
  apiName: "caseHasHearing",
  one: {
    object: objArbitrationCase,
    metadata: {
      apiName: "hearings",
      displayName: "hearings",
      pluralDisplayName: "hearings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHearingSession,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkCaseHasExhibit = defineLink({
  apiName: "caseHasExhibit",
  one: {
    object: objArbitrationCase,
    metadata: {
      apiName: "exhibits",
      displayName: "exhibits",
      pluralDisplayName: "exhibits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExhibitRecord,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkCaseHasDecision = defineLink({
  apiName: "caseHasDecision",
  one: {
    object: objArbitrationCase,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdjudicationDecision,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkCaseHasActorRun = defineLink({
  apiName: "caseHasActorRun",
  one: {
    object: objArbitrationCase,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrationActorRun,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkActorRunHasGateCheck = defineLink({
  apiName: "actorRunHasGateCheck",
  one: {
    object: objArbitrationActorRun,
    metadata: {
      apiName: "gateChecks",
      displayName: "gateChecks",
      pluralDisplayName: "gateChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGateCheck,
    metadata: {
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const actionFileNewArbitrationCase = defineCreateObjectAction({
  objectType: objArbitrationCase,
  apiName: "file-new-arbitration-case",
  displayName: "File New Arbitration Case",
  description: "Creates a new arbitration case record and initiates the intake pipeline state.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    disputeType: reqStr(),
    filingDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleHearingSession = defineCreateObjectAction({
  objectType: objHearingSession,
  apiName: "schedule-hearing-session",
  displayName: "Schedule Hearing Session",
  description: "Schedules a new hearing session linked to an existing arbitration case.",
  status: "active",
  parameterConfiguration: {
    hearingId: reqStr(),
    scheduledDate: reqTs(),
    durationMinutes: reqInt(),
    transcriptRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitExhibitRecord = defineCreateObjectAction({
  objectType: objExhibitRecord,
  apiName: "submit-exhibit-record",
  displayName: "Submit Exhibit Record",
  description: "Registers a new evidentiary exhibit with chain-of-custody hash verification.",
  status: "active",
  parameterConfiguration: {
    exhibitId: reqStr(),
    exhibitType: reqStr(),
    chainOfCustodyHash: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderAdjudicationDecision = defineCreateObjectAction({
  objectType: objAdjudicationDecision,
  apiName: "render-adjudication-decision",
  displayName: "Render Adjudication Decision",
  description: "Records a decision outcome after governor gate approval, marking the case as decided.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    renderedDate: reqTs(),
    governorApprovalScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateActorRunForApproval = defineCreateObjectAction({
  objectType: objArbitrationActorRun,
  apiName: "escalate-actor-run-for-approval",
  displayName: "Escalate Actor Run for Approval",
  description: "Triggers a human-in-the-loop interrupt on the actor run when escalation is required.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorGateCheck = defineCreateObjectAction({
  objectType: objGovernorGateCheck,
  apiName: "execute-governor-gate-check",
  displayName: "Execute Governor Gate Check",
  description: "Runs the independent ArbitrationGovernor evaluation against the current actor run state.",
  status: "active",
  parameterConfiguration: {
    gateCheckId: reqStr(),
    checkTimestamp: reqTs(),
    complianceScore: reqDbl(),
    hardConstraintViolated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
