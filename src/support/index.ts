/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface BrandingDTO {
  display_name: string;
  logo_url?: string;
  demand_prefix?: string;
}

export interface SettingsDTO {
  branding: BrandingDTO;
  default_role_key?: string;
}

export interface CreateRoleRequestDTO {
  /**
   * @minLength 1
   * @pattern ^[a-z0-9][a-z0-9_-]{0,63}$
   */
  key: string;
  /**
   * @minLength 0
   * @maxLength 120
   */
  name: string;
  /** @uniqueItems true */
  permissions: (
    | "ROLES_MANAGE"
    | "CATALOG_MANAGE"
    | "MEMBERS_MANAGE"
    | "DEMANDS_VIEW_ALL"
    | "DEMANDS_UPDATE"
    | "DEMANDS_MESSAGE"
  )[];
}

export interface CreateRolesRequestDTO {
  /**
   * @maxItems 50
   * @minItems 1
   */
  roles: CreateRoleRequestDTO[];
}

export interface RoleResponseDTO {
  id: string;
  key: string;
  name: string;
  /** @uniqueItems true */
  permissions: (
    | "ROLES_MANAGE"
    | "CATALOG_MANAGE"
    | "MEMBERS_MANAGE"
    | "DEMANDS_VIEW_ALL"
    | "DEMANDS_UPDATE"
    | "DEMANDS_MESSAGE"
  )[];
}

export interface MemberImportEntryDTO {
  /**
   * @minLength 0
   * @maxLength 254
   */
  email: string;
  /**
   * @minLength 0
   * @maxLength 64
   */
  role_key: string;
}

export interface MemberImportRequestDTO {
  /**
   * @maxItems 1000
   * @minItems 1
   */
  members: MemberImportEntryDTO[];
}

export interface MemberImportReportDTO {
  /** @format int32 */
  assigned: number;
  not_lab_members: string[];
}

export interface CreateFlowRequestDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  label: string;
  /**
   * @minLength 0
   * @maxLength 120
   */
  name: string;
  /**
   * @minLength 0
   * @maxLength 1000
   */
  description: string;
  /**
   * @maxItems 50
   * @minItems 0
   */
  role_keys: string[];
}

export interface CreateFlowsRequestDTO {
  /**
   * @maxItems 50
   * @minItems 1
   */
  flows: CreateFlowRequestDTO[];
}

export interface FlowResponseDTO {
  id: string;
  label: string;
  name: string;
  description: string;
  role_keys: string[];
}

export interface CreateFaqRequestDTO {
  /**
   * @minLength 0
   * @maxLength 500
   */
  question: string;
  /**
   * @minLength 0
   * @maxLength 5000
   */
  answer: string;
}

export interface CreateFaqsRequestDTO {
  /**
   * @maxItems 50
   * @minItems 1
   */
  faqs: CreateFaqRequestDTO[];
}

export interface FaqResponseDTO {
  id: string;
  question: string;
  answer: string;
}

export interface OpenDemandRequestDTO {
  /**
   * @minLength 1
   * @pattern ^[a-f0-9]{24}$
   */
  demand_type_id: string;
  /**
   * @minLength 0
   * @maxLength 200
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 5000
   */
  description: string;
  /**
   * @maxItems 5
   * @minItems 0
   */
  attachment_media_ids: string[];
}

export interface DemandMessageAuthorDTO {
  id: string;
  name?: string;
}

export interface DemandMessageResponseDTO {
  id: string;
  author: DemandMessageAuthorDTO;
  content: string;
  /** @format date-time */
  created_at?: string;
}

export interface DemandRequesterDTO {
  id: string;
  name?: string;
  role_name: string;
}

export interface DemandResponseDTO {
  id: string;
  /** @format int64 */
  number: number;
  code: string;
  status: "OPEN" | "IN_TRIAGE" | "WAITING_CLIENT" | "IN_PROGRESS" | "ESCALATED" | "DONE" | "CANCELED";
  title: string;
  description: string;
  current_owner?: string;
  attachment_media_ids: string[];
  requester: DemandRequesterDTO;
  demand_type: DemandTypeSnapshotDTO;
  /** @format date-time */
  created_at?: string;
  timeline: DemandStageDTO[];
  completion_evidence?: string;
  messages: DemandMessageResponseDTO[];
  cancellation_reason?: string;
  completion_attachment_media_ids: string[];
  cancellation_attachment_media_ids: string[];
  meeting_agenda?: MeetingAgendaResponseDTO;
}

export interface DemandStageDTO {
  status: "OPEN" | "IN_TRIAGE" | "WAITING_CLIENT" | "IN_PROGRESS" | "ESCALATED" | "DONE" | "CANCELED";
  owner: string;
  /** @format date-time */
  created_at: string;
}

export interface DemandTypeFlowDTO {
  id?: string;
  name: string;
  label: string;
  description: string;
}

export interface DemandTypeSnapshotDTO {
  id?: string;
  name: string;
  flow?: DemandTypeFlowDTO;
  first_response_sla: SlaDTO;
  resolution_sla?: SlaDTO;
}

export interface MeetingAgendaResponseDTO {
  url: string;
  /** @format date */
  date?: string;
  time?: string;
}

export interface SlaDTO {
  /** @format int32 */
  business_days?: number;
  text: string;
}

export interface CreateDemandMessageRequestDTO {
  /**
   * @minLength 0
   * @maxLength 5000
   */
  content: string;
}

export interface AttachmentUploadRequestDTO {
  /**
   * @minLength 0
   * @maxLength 100
   */
  content_type: string;
  /** @format int64 */
  size_bytes: number;
}

export interface AttachmentUploadResponseDTO {
  media_id: string;
  upload: UploadFormDTO;
  /** @format date-time */
  expires_at: string;
}

export interface UploadFormDTO {
  url: string;
  fields: Record<string, string>;
}

export interface CreateDemandTypeRequestDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  name: string;
  first_response_sla: SlaRequestDTO;
  resolution_sla?: SlaRequestDTO;
  /**
   * @maxItems 50
   * @minItems 0
   */
  keywords: string[];
  flow: DemandTypeFlowRequestDTO;
  /**
   * @maxItems 50
   * @minItems 0
   */
  role_keys: string[];
}

export interface CreateDemandTypesRequestDTO {
  /**
   * @maxItems 200
   * @minItems 1
   */
  demand_types: CreateDemandTypeRequestDTO[];
}

export interface DemandTypeFlowRequestDTO {
  /**
   * @minLength 1
   * @pattern ^[a-f0-9]{24}$
   */
  id: string;
}

export interface SlaRequestDTO {
  /**
   * @format int32
   * @min 0
   * @max 365
   */
  business_days?: number;
  /**
   * @minLength 0
   * @maxLength 120
   */
  text: string;
}

export interface DemandTypeResponseDTO {
  id?: string;
  name: string;
  flow?: DemandTypeFlowDTO;
  first_response_sla: SlaDTO;
  resolution_sla?: SlaDTO;
  keywords: string[];
  role_names: string[];
}

export interface ChangeDemandStatusRequestDTO {
  status: "OPEN" | "IN_TRIAGE" | "WAITING_CLIENT" | "IN_PROGRESS" | "ESCALATED" | "DONE" | "CANCELED";
  /**
   * @minLength 0
   * @maxLength 5000
   */
  completion_evidence?: string;
  /**
   * @minLength 0
   * @maxLength 5000
   */
  cancellation_reason?: string;
  /**
   * @maxItems 5
   * @minItems 0
   */
  attachment_media_ids: string[];
  meeting_agenda?: MeetingAgendaRequestDTO;
}

export interface MeetingAgendaRequestDTO {
  /**
   * @minLength 0
   * @maxLength 2048
   * @pattern https://[^\s/?#]+\S*
   */
  url: string;
  /** @format date */
  date: string;
  time: string;
}

export interface Pageable {
  /**
   * @format int32
   * @min 0
   */
  page?: number;
  /**
   * @format int32
   * @min 1
   */
  size?: number;
  sort?: string[];
}

export interface MemberResponseDTO {
  user_id: string;
  name: string;
  email: string;
  avatar_url?: string;
  role_key?: string;
  role_name?: string;
  explicit: boolean;
}

export interface PageMemberResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: MemberResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  number_of_elements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageableObject {
  /** @format int64 */
  offset?: number;
  sort?: SortObject;
  paged?: boolean;
  /** @format int32 */
  page_number?: number;
  /** @format int32 */
  page_size?: number;
  unpaged?: boolean;
}

export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface PageFaqResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: FaqResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  number_of_elements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface DemandListItemDTO {
  id: string;
  code: string;
  title: string;
  requester: DemandRequesterDTO;
  flow?: DemandTypeFlowDTO;
  status: "OPEN" | "IN_TRIAGE" | "WAITING_CLIENT" | "IN_PROGRESS" | "ESCALATED" | "DONE" | "CANCELED";
  first_response_sla: SlaDTO;
  current_owner?: string;
  /** @format date-time */
  created_at?: string;
}

export interface PageDemandListItemDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: DemandListItemDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  number_of_elements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageDemandResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: DemandResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  number_of_elements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export namespace V1 {
  /**
   * No description
   * @tags Settings
   * @name GetSettings
   * @summary The lab settings: branding and default role key
   * @request GET:/v1/labs/{whitelabelLabId}/settings
   * @secure
   * @response `200` `SettingsDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace GetSettings {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SettingsDTO;
  }

  /**
   * No description
   * @tags Settings
   * @name EnableSupport
   * @summary Enable support in a lab with the starter settings (platform admin); 409 if the lab is already enabled
   * @request POST:/v1/labs/{whitelabelLabId}/settings
   * @secure
   * @response `201` `SettingsDTO` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace EnableSupport {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SettingsDTO;
  }

  /**
   * No description
   * @tags Roles
   * @name CreateRoles
   * @summary Create roles, each with its key, name and permissions; none is created when a key is repeated or the lab already has it (409)
   * @request POST:/v1/labs/{whitelabelLabId}/roles
   * @secure
   * @response `201` `(RoleResponseDTO)[]` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace CreateRoles {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateRolesRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = RoleResponseDTO[];
  }

  /**
   * No description
   * @tags Members
   * @name ImportMembers
   * @summary Assign lab roles to lab members by e-mail; unknown e-mails are reported
   * @request POST:/v1/labs/{whitelabelLabId}/members/import
   * @secure
   * @response `200` `MemberImportReportDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace ImportMembers {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = MemberImportRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MemberImportReportDTO;
  }

  /**
   * No description
   * @tags Flows
   * @name CreateFlows
   * @summary Create flows, each with its label, name, description (in Portuguese) and role keys, translated into English and Spanish
   * @request POST:/v1/labs/{whitelabelLabId}/flows
   * @secure
   * @response `201` `(FlowResponseDTO)[]` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace CreateFlows {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateFlowsRequestDTO;
    export type RequestHeaders = {
      "Accept-Language"?: string;
    };
    export type ResponseBody = FlowResponseDTO[];
  }

  /**
   * No description
   * @tags FAQ
   * @name GetFaqs
   * @summary A page of the lab's questions and answers, in the order they were created and in the Accept-Language asked for (pt, en or es; pt otherwise or when untranslated); any member of the lab can read them
   * @request GET:/v1/lab/{whitelabelLabId}/faq
   * @secure
   * @response `200` `PageFaqResponseDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace GetFaqs {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      "Accept-Language"?: string;
    };
    export type ResponseBody = PageFaqResponseDTO;
  }

  /**
   * No description
   * @tags FAQ
   * @name CreateFaqs
   * @summary Create up to 50 questions, each with its answer in Portuguese, all or nothing, translated into English and Spanish
   * @request POST:/v1/lab/{whitelabelLabId}/faq
   * @secure
   * @response `201` `(FaqResponseDTO)[]` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace CreateFaqs {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateFaqsRequestDTO;
    export type RequestHeaders = {
      "Accept-Language"?: string;
    };
    export type ResponseBody = FaqResponseDTO[];
  }

  /**
   * No description
   * @tags Demands
   * @name GetAll
   * @summary Every demand of the lab, newest first, for roles granted the view-all-demands permission
   * @request GET:/v1/lab/{whitelabelLabId}/demands
   * @secure
   * @response `200` `PageDemandListItemDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace GetAll {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDemandListItemDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name OpenDemand
   * @summary Open a demand of a demand type the caller's role lists
   * @request POST:/v1/lab/{whitelabelLabId}/demands
   * @secure
   * @response `201` `DemandResponseDTO` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace OpenDemand {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = OpenDemandRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DemandResponseDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name AddMessage
   * @summary Add a message to a demand, for its requester or roles granted the message-demands permission
   * @request POST:/v1/lab/{whitelabelLabId}/demands/{demandId}/messages
   * @secure
   * @response `201` `DemandMessageResponseDTO` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace AddMessage {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
      /** @pattern ^[a-f0-9]{24}$ */
      demandId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDemandMessageRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DemandMessageResponseDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name CreateAttachmentUpload
   * @summary Start the upload of an image to attach to a demand; the client posts the file straight to storage
   * @request POST:/v1/lab/{whitelabelLabId}/demands/attachments
   * @secure
   * @response `201` `AttachmentUploadResponseDTO` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace CreateAttachmentUpload {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AttachmentUploadRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AttachmentUploadResponseDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name GetDemandTypes
   * @summary Demand types the caller's role can open, in the settings order, optionally searched by keywords and name; empty when the caller has no role. Names, SLA texts, keywords and flows come in the Accept-Language asked for (pt, en or es; pt otherwise or when untranslated), and the search also matches the name and keywords in that language
   * @request GET:/v1/lab/{whitelabelLabId}/demand/type
   * @secure
   * @response `200` `(DemandTypeResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace GetDemandTypes {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {
      /**
       * @minLength 0
       * @maxLength 100
       */
      q?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      "Accept-Language"?: string;
    };
    export type ResponseBody = DemandTypeResponseDTO[];
  }

  /**
   * No description
   * @tags Demands
   * @name CreateDemandTypes
   * @summary Create demand types, each with its name, SLA texts and keywords (in Portuguese, translated into English and Spanish)
   * @request POST:/v1/lab/{whitelabelLabId}/demand/type
   * @secure
   * @response `201` `(DemandTypeResponseDTO)[]` Created
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace CreateDemandTypes {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDemandTypesRequestDTO;
    export type RequestHeaders = {
      "Accept-Language"?: string;
    };
    export type ResponseBody = DemandTypeResponseDTO[];
  }

  /**
   * No description
   * @tags Demands
   * @name ChangeStatus
   * @summary Change a demand's status, recording the timeline and notifying the requester, for roles granted the update-demands permission
   * @request PATCH:/v1/lab/{whitelabelLabId}/demands/{demandId}/status
   * @secure
   * @response `200` `DemandResponseDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace ChangeStatus {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
      /** @pattern ^[a-f0-9]{24}$ */
      demandId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ChangeDemandStatusRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DemandResponseDTO;
  }

  /**
   * No description
   * @tags Members
   * @name ListMembers
   * @summary List lab members with their effective lab role
   * @request GET:/v1/labs/{whitelabelLabId}/members
   * @secure
   * @response `200` `PageMemberResponseDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace ListMembers {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {
      role_key?: string;
      /**
       * @minLength 0
       * @maxLength 100
       */
      q?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageMemberResponseDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name Get
   * @summary One demand, for its requester or roles granted the view-all-demands permission
   * @request GET:/v1/lab/{whitelabelLabId}/demands/{demandId}
   * @secure
   * @response `200` `DemandResponseDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace Get {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
      /** @pattern ^[a-f0-9]{24}$ */
      demandId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DemandResponseDTO;
  }

  /**
   * No description
   * @tags Demands
   * @name ListMine
   * @summary The caller's demands in the lab, newest first
   * @request GET:/v1/lab/{whitelabelLabId}/demands/mine
   * @secure
   * @response `200` `PageDemandResponseDTO` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace ListMine {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDemandResponseDTO;
  }

  /**
   * No description
   * @tags Members
   * @name RemoveMember
   * @summary Remove a member's explicit role so the settings default applies
   * @request DELETE:/v1/labs/{whitelabelLabId}/members/{userId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace RemoveMember {
    export type RequestParams = {
      /** @pattern ^[a-f0-9]{24}$ */
      whitelabelLabId: string;
      /** @pattern ^[a-f0-9]{24}$ */
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}

export namespace Media {
  /**
   * No description
   * @tags Media
   * @name OpenFile
   * @summary Redirect to a temporary link to the image (variant=original or thumb), usable in <img src>
   * @request GET:/media/v1/files/{mediaId}
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `403` `void` user not authenticated or not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `500` `void` Internal Server Error
   * @response `503` `void` a downstream service is not available
   */
  export namespace OpenFile {
    export type RequestParams = {
      mediaId: string;
    };
    export type RequestQuery = {
      /** @default "original" */
      variant?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}

import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, HeadersDefaults, ResponseType } from "axios";
import axios from "axios";
import { serializeQuery } from "../utils/serializequery";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<FullRequestParams, "body" | "method" | "query" | "path">;

export interface ApiConfig<SecurityDataType = unknown> extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({ securityWorker, secure, format, ...axiosConfig }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      paramsSerializer: { serialize: serializeQuery },
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/support",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(params1: AxiosRequestConfig, params2?: AxiosRequestConfig): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method && this.instance.defaults.headers[method.toLowerCase() as keyof HeadersDefaults]) || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] = property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(key, isFileType ? formItem : this.stringifyFormItem(formItem));
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (type === ContentType.FormData && body && body !== null && typeof body === "object") {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (type === ContentType.Text && body && body !== null && typeof body !== "string") {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Strateegia Support - Api Documentation
 * @version 0.1.0
 * @license Apache 2.0 (http://www.apache.org/licenses/LICENSE-2.0.html)
 * @baseUrl https://api.strateegia.digital/support
 * @contact Suporte Strateegia <support@strateegia.digital> (https://strateegia.digital)
 *
 * Services referring to the support platform of strateegia.digital
 */
export class Support<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags Settings
     * @name GetSettings
     * @summary The lab settings: branding and default role key
     * @request GET:/v1/labs/{whitelabelLabId}/settings
     * @secure
     * @response `200` `SettingsDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    getSettings: (whitelabelLabId: string, params: RequestParams = {}) =>
      this.request<SettingsDTO, void>({
        path: `/v1/labs/${whitelabelLabId}/settings`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Settings
     * @name EnableSupport
     * @summary Enable support in a lab with the starter settings (platform admin); 409 if the lab is already enabled
     * @request POST:/v1/labs/{whitelabelLabId}/settings
     * @secure
     * @response `201` `SettingsDTO` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    enableSupport: (whitelabelLabId: string, params: RequestParams = {}) =>
      this.request<SettingsDTO, void>({
        path: `/v1/labs/${whitelabelLabId}/settings`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Roles
     * @name CreateRoles
     * @summary Create roles, each with its key, name and permissions; none is created when a key is repeated or the lab already has it (409)
     * @request POST:/v1/labs/{whitelabelLabId}/roles
     * @secure
     * @response `201` `(RoleResponseDTO)[]` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    createRoles: (whitelabelLabId: string, data: CreateRolesRequestDTO, params: RequestParams = {}) =>
      this.request<RoleResponseDTO[], void>({
        path: `/v1/labs/${whitelabelLabId}/roles`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Members
     * @name ImportMembers
     * @summary Assign lab roles to lab members by e-mail; unknown e-mails are reported
     * @request POST:/v1/labs/{whitelabelLabId}/members/import
     * @secure
     * @response `200` `MemberImportReportDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    importMembers: (whitelabelLabId: string, data: MemberImportRequestDTO, params: RequestParams = {}) =>
      this.request<MemberImportReportDTO, void>({
        path: `/v1/labs/${whitelabelLabId}/members/import`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Flows
     * @name CreateFlows
     * @summary Create flows, each with its label, name, description (in Portuguese) and role keys, translated into English and Spanish
     * @request POST:/v1/labs/{whitelabelLabId}/flows
     * @secure
     * @response `201` `(FlowResponseDTO)[]` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    createFlows: (whitelabelLabId: string, data: CreateFlowsRequestDTO, params: RequestParams = {}) =>
      this.request<FlowResponseDTO[], void>({
        path: `/v1/labs/${whitelabelLabId}/flows`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags FAQ
     * @name GetFaqs
     * @summary A page of the lab's questions and answers, in the order they were created and in the Accept-Language asked for (pt, en or es; pt otherwise or when untranslated); any member of the lab can read them
     * @request GET:/v1/lab/{whitelabelLabId}/faq
     * @secure
     * @response `200` `PageFaqResponseDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    getFaqs: (
      whitelabelLabId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageFaqResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/faq`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags FAQ
     * @name CreateFaqs
     * @summary Create up to 50 questions, each with its answer in Portuguese, all or nothing, translated into English and Spanish
     * @request POST:/v1/lab/{whitelabelLabId}/faq
     * @secure
     * @response `201` `(FaqResponseDTO)[]` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    createFaqs: (whitelabelLabId: string, data: CreateFaqsRequestDTO, params: RequestParams = {}) =>
      this.request<FaqResponseDTO[], void>({
        path: `/v1/lab/${whitelabelLabId}/faq`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name GetAll
     * @summary Every demand of the lab, newest first, for roles granted the view-all-demands permission
     * @request GET:/v1/lab/{whitelabelLabId}/demands
     * @secure
     * @response `200` `PageDemandListItemDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    getAll: (
      whitelabelLabId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageDemandListItemDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name OpenDemand
     * @summary Open a demand of a demand type the caller's role lists
     * @request POST:/v1/lab/{whitelabelLabId}/demands
     * @secure
     * @response `201` `DemandResponseDTO` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    openDemand: (whitelabelLabId: string, data: OpenDemandRequestDTO, params: RequestParams = {}) =>
      this.request<DemandResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name AddMessage
     * @summary Add a message to a demand, for its requester or roles granted the message-demands permission
     * @request POST:/v1/lab/{whitelabelLabId}/demands/{demandId}/messages
     * @secure
     * @response `201` `DemandMessageResponseDTO` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    addMessage: (
      whitelabelLabId: string,
      demandId: string,
      data: CreateDemandMessageRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<DemandMessageResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands/${demandId}/messages`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name CreateAttachmentUpload
     * @summary Start the upload of an image to attach to a demand; the client posts the file straight to storage
     * @request POST:/v1/lab/{whitelabelLabId}/demands/attachments
     * @secure
     * @response `201` `AttachmentUploadResponseDTO` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    createAttachmentUpload: (whitelabelLabId: string, data: AttachmentUploadRequestDTO, params: RequestParams = {}) =>
      this.request<AttachmentUploadResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands/attachments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name GetDemandTypes
     * @summary Demand types the caller's role can open, in the settings order, optionally searched by keywords and name; empty when the caller has no role. Names, SLA texts, keywords and flows come in the Accept-Language asked for (pt, en or es; pt otherwise or when untranslated), and the search also matches the name and keywords in that language
     * @request GET:/v1/lab/{whitelabelLabId}/demand/type
     * @secure
     * @response `200` `(DemandTypeResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    getDemandTypes: (
      whitelabelLabId: string,
      query?: {
        /**
         * @minLength 0
         * @maxLength 100
         */
        q?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<DemandTypeResponseDTO[], void>({
        path: `/v1/lab/${whitelabelLabId}/demand/type`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name CreateDemandTypes
     * @summary Create demand types, each with its name, SLA texts and keywords (in Portuguese, translated into English and Spanish)
     * @request POST:/v1/lab/{whitelabelLabId}/demand/type
     * @secure
     * @response `201` `(DemandTypeResponseDTO)[]` Created
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    createDemandTypes: (whitelabelLabId: string, data: CreateDemandTypesRequestDTO, params: RequestParams = {}) =>
      this.request<DemandTypeResponseDTO[], void>({
        path: `/v1/lab/${whitelabelLabId}/demand/type`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name ChangeStatus
     * @summary Change a demand's status, recording the timeline and notifying the requester, for roles granted the update-demands permission
     * @request PATCH:/v1/lab/{whitelabelLabId}/demands/{demandId}/status
     * @secure
     * @response `200` `DemandResponseDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    changeStatus: (
      whitelabelLabId: string,
      demandId: string,
      data: ChangeDemandStatusRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<DemandResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands/${demandId}/status`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Members
     * @name ListMembers
     * @summary List lab members with their effective lab role
     * @request GET:/v1/labs/{whitelabelLabId}/members
     * @secure
     * @response `200` `PageMemberResponseDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    listMembers: (
      whitelabelLabId: string,
      query: {
        role_key?: string;
        /**
         * @minLength 0
         * @maxLength 100
         */
        q?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageMemberResponseDTO, void>({
        path: `/v1/labs/${whitelabelLabId}/members`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name Get
     * @summary One demand, for its requester or roles granted the view-all-demands permission
     * @request GET:/v1/lab/{whitelabelLabId}/demands/{demandId}
     * @secure
     * @response `200` `DemandResponseDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    get: (whitelabelLabId: string, demandId: string, params: RequestParams = {}) =>
      this.request<DemandResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands/${demandId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Demands
     * @name ListMine
     * @summary The caller's demands in the lab, newest first
     * @request GET:/v1/lab/{whitelabelLabId}/demands/mine
     * @secure
     * @response `200` `PageDemandResponseDTO` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    listMine: (
      whitelabelLabId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageDemandResponseDTO, void>({
        path: `/v1/lab/${whitelabelLabId}/demands/mine`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Members
     * @name RemoveMember
     * @summary Remove a member's explicit role so the settings default applies
     * @request DELETE:/v1/labs/{whitelabelLabId}/members/{userId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    removeMember: (whitelabelLabId: string, userId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/labs/${whitelabelLabId}/members/${userId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  media = {
    /**
     * No description
     *
     * @tags Media
     * @name OpenFile
     * @summary Redirect to a temporary link to the image (variant=original or thumb), usable in <img src>
     * @request GET:/media/v1/files/{mediaId}
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `403` `void` user not authenticated or not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `500` `void` Internal Server Error
     * @response `503` `void` a downstream service is not available
     */
    openFile: (
      mediaId: string,
      query?: {
        /** @default "original" */
        variant?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/media/v1/files/${mediaId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),
  };
}
