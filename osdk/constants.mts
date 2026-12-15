export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2612" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-261-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.arbitrationadjudicationpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2612" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Arbitration & Adjudication Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent arbitration and adjudication practice managing case materials, hearings, exhibits, and decisions under a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/arbitration-adjudication-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArbitrationCase": "caseId",
  "HearingSession": "hearingId",
  "ExhibitRecord": "exhibitId",
  "AdjudicationDecision": "decisionId",
  "ArbitrationActorRun": "runId",
  "GovernorGateCheck": "gateCheckId"
} as const;
export const ACTION_BINDINGS = {
  "file-new-arbitration-case": {
    "objectType": "ArbitrationCase",
    "primaryKey": "caseId"
  },
  "schedule-hearing-session": {
    "objectType": "HearingSession",
    "primaryKey": "hearingId"
  },
  "submit-exhibit-record": {
    "objectType": "ExhibitRecord",
    "primaryKey": "exhibitId"
  },
  "render-adjudication-decision": {
    "objectType": "AdjudicationDecision",
    "primaryKey": "decisionId"
  },
  "escalate-actor-run-for-approval": {
    "objectType": "ArbitrationActorRun",
    "primaryKey": "runId"
  },
  "execute-governor-gate-check": {
    "objectType": "GovernorGateCheck",
    "primaryKey": "gateCheckId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
