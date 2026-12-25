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

export interface UserRoleDTO {
  role: "ADMIN" | "MENTOR" | "INVESTOR";
}

export interface UpdatePasswordRecoveryDTO {
  /** @minLength 1 */
  hash: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  password: string;
}

export interface RequestHashPasswordRecoveryDTO {
  /** @minLength 1 */
  email: string;
  /**
   * @minLength 6
   * @maxLength 6
   */
  code: string;
}

export interface PasswordRecoveryHashResponseDTO {
  hash: string;
  /** @format int64 */
  attempts: number;
}

export interface UpdateUserInfoDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  /**
   * @minLength 0
   * @maxLength 140
   */
  bio?: string;
  /** @minLength 1 */
  email: string;
  phone?: string;
  company?: string;
}

export interface AccountShareMember {
  id: string;
  name: string;
  email: string;
  username: string;
  avatar_url?: string;
  keep_on_downgrade: boolean;
  /** @format date-time */
  added_at?: string;
}

export interface Extra {
  strateegia_usage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discover_strateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface Glossary {
  terms?: string;
  /** @format date-time */
  created_at: string;
  /** @format date-time */
  updated_at?: string;
}

export interface NetworkInfo {
  /** @format int64 */
  following_count: number;
  /** @format int64 */
  followers_count: number;
}

export interface PlanResponseDTO {
  /** @format int32 */
  project_limit?: number;
  /** @format int32 */
  sharing_limit?: number;
  type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  /** @format date-time */
  final_date?: string;
}

export interface SocialMedia {
  facebook?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
}

export interface UserResponseDTO {
  id?: string;
  name: string;
  bio?: string;
  email: string;
  username: string;
  avatar_url?: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  roles: ("ADMIN" | "MENTOR" | "INVESTOR")[];
  phone?: string;
  company?: string;
  language: "PT_BR" | "EN_US" | "ES_ES";
  plan: PlanResponseDTO;
  sharings: AccountShareMember[];
  /** @format int32 */
  my_project_limit?: number;
  remove_sharings_from_projects: boolean;
  lab_name?: string;
  term_accepted: boolean;
  lab_logo?: string;
  lab_custom_subdomain?: string;
  newslatter_accepted: boolean;
  extra?: Extra;
  network_info: NetworkInfo;
  social_media: SocialMedia;
  /** @format int32 */
  credits: number;
  aux_id?: string;
  email_validated: boolean;
  force_email_validation: boolean;
  glossary?: Glossary;
  force_two_factor_for_lab_members: boolean;
  support_roles: UserSupportRoleResponseDTO[];
}

export interface UserSupportRoleResponseDTO {
  whitelabel_lab_id: string;
  role_key: string;
}

export interface KeepUsersOnDowngradeDTO {
  user_ids: string[];
  remove_from_projects: boolean;
}

export interface UpdateEmailNotificationDTO {
  receive_notice_point: boolean;
  receive_convergence_point: boolean;
  receive_checkpoint: boolean;
  receive_invite_project_participation: boolean;
  receive_status_point: boolean;
}

export interface EmailNotificationDTO {
  receive_notice_point: boolean;
  receive_convergence_point: boolean;
  receive_checkpoint: boolean;
  receive_invite_project_participation: boolean;
  receive_status_point: boolean;
}

export interface CreateSharingLinkDTO {
  /**
   * @format int64
   * @min 1
   */
  expiration_in_days: number;
}

export interface SharingLinkResponseDTO {
  id: string;
  code: string;
  lab_id: string;
  /** @format date-time */
  expires_at: string;
  /** @format date-time */
  created_at?: string;
}

export interface UpdateNewsDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  text: string;
  /**
   * @minLength 0
   * @maxLength 20
   */
  button_text: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learn_url: string;
  news_color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language?: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journey_ids?: string[];
  external_link: boolean;
}

export interface NewsResponseDTO {
  id?: string;
  text: string;
  button_text: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learn_url: string;
  news_color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language?: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journey_ids?: string[];
  external_link: boolean;
  subdomain?: string;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  /** @format date-time */
  updated_at?: string;
  updated_by?: string;
}

export interface GlossaryTermsRequestDTO {
  /**
   * @minLength 0
   * @maxLength 5000
   */
  glossary_terms?: string;
}

export interface CreditRecurrenceRequestDTO {
  /**
   * @format int32
   * @min 5
   * @max 1000000
   */
  amount: number;
  /** @minItems 1 */
  member_ids: string[];
  periodicity: "WEEKLY" | "BIWEEKLY" | "MONTHLY";
  /** @format date-time */
  start_at: string;
  auto_renewal: boolean;
  /** @format int32 */
  auto_renewal_threshold?: number;
}

export interface CreditRecurrenceResponseDTO {
  id: string;
  /** @format int32 */
  amount: number;
  periodicity: "WEEKLY" | "BIWEEKLY" | "MONTHLY";
  /** @format date-time */
  start_at: string;
  /** @format date-time */
  next_run_at?: string;
  status: "ACTIVE" | "PAUSED" | "SUSPENDED";
  member_ids: string[];
  /** @format int32 */
  members_count: number;
  members_preview: RecurrenceMemberDTO[];
  auto_renewal: boolean;
  /** @format int32 */
  auto_renewal_threshold?: number;
  /** @format date-time */
  created_at?: string;
}

export interface RecurrenceMemberDTO {
  id: string;
  name?: string;
  username?: string;
  avatar_url?: string;
}

export interface AuthProviderDTO {
  id?: string;
  /** @minLength 1 */
  name: string;
  /** @minLength 1 */
  logo_url: string;
  /** @minLength 1 */
  authorization_endpoint: string;
  /** @minLength 1 */
  token_endpoint: string;
  /** @minLength 1 */
  userinfo_endpoint: string;
  scope: string[];
  /** @minLength 1 */
  client_id: string;
  /** @minLength 1 */
  client_secret: string;
  /** @minLength 1 */
  redirect_uri: string;
  domain_list: string[];
  has_id_token: boolean;
  userinfo_field_configuration?: UserinfoFieldConfiguration;
  type?: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface UserinfoFieldConfiguration {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  /** @minLength 1 */
  email: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  password: string;
  term_accepted: boolean;
  newsletter_accepted: boolean;
  language: "PT_BR" | "EN_US" | "ES_ES";
  strateegia_usage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discover_strateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
  aux_id?: string;
}

export interface CreateProviderUserDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  /** @minLength 1 */
  email: string;
  term_accepted: boolean;
  newsletter_accepted: boolean;
  language: "PT_BR" | "EN_US" | "ES_ES";
  strateegia_usage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discover_strateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
  /** @minLength 1 */
  provider_id: string;
  /** @minLength 1 */
  external_id: string;
  /** @minLength 1 */
  access_token: string;
}

export interface RequestPasswordRecoveryDTO {
  /** @minLength 1 */
  email: string;
}

export interface ShareAccountWithUsersDTO {
  /** @minItems 1 */
  user_ids: string[];
}

export interface NetworkResponseDTO {
  user: Profile;
  is_mutual_follow: boolean;
  mutualFollow?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  username: string;
  bio?: string;
  avatar_url?: string;
}

export interface FeedbackScoreDTO {
  /** @format int32 */
  score: number;
}

export interface CreateCredentialDTO {
  /**
   * @minLength 3
   * @maxLength 50
   */
  title: string;
}

export interface CredentialResponseDTO {
  id?: string;
  title: string;
  api_key: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface VerifyEmailValidationCodeRequestDTO {
  email: string;
  /** @minLength 1 */
  code: string;
}

export interface EmailValidationVerificationResponseDTO {
  verified: boolean;
}

export interface EmailValidationRequestDTO {
  subdomain?: string;
}

export interface StartEmailValidationResponseDTO {
  id: string;
  email: string;
  /** @format date-time */
  started_at: string;
}

export interface TwoFactorChallengeResponseDTO {
  challenge_token: string;
}

export interface TwoFactorVerifyDTO {
  /** @minLength 1 */
  challenge_token: string;
  /** @pattern \d{6} */
  code: string;
  trust_device: boolean;
}

export interface TwoFactorDisableDTO {
  /** @minLength 1 */
  password: string;
}

export interface CreateNewsDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  text: string;
  /**
   * @minLength 0
   * @maxLength 20
   */
  button_text: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learn_url: string;
  news_color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language?: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journey_ids?: string[];
  external_link: boolean;
  subdomain?: string;
}

export interface NewsInteractionResponseDTO {
  id?: string;
  news_id: string;
  user_id: string;
  /** @format date-time */
  timestamp: string;
}

export interface DecodedExternalTokenResponseDTO {
  sub: string;
  name?: string;
  email: string;
  journey_id: string;
  registered: boolean;
  enrollment: boolean;
}

export interface SignInDTO {
  username?: string;
  password?: string;
  keep_connected: boolean;
}

export interface RefreshTokenDTO {
  /** @minLength 1 */
  refresh_token: string;
}

export interface JWTResponseDTO {
  access_token: string;
  refresh_token: string;
}

export interface TwoFactorResendDTO {
  /** @minLength 1 */
  challenge_token: string;
}

export interface UpdateLabSubdomainDTO {
  custom_subdomain?: string;
}

export interface LabDTO {
  lab_name?: string;
  lab_logo?: string;
  lab_subdomain?: string;
  force_two_factor_for_lab_members: boolean;
}

export interface UpdatePlanTypeDTO {
  emails: string[];
  plan_type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
}

export interface UpdateUsernameDTO {
  /**
   * @minLength 3
   * @maxLength 20
   * @pattern ^[A-Za-z0-9]+$
   */
  username: string;
}

export interface UpdateUserTermDTO {
  term_accepted: boolean;
}

export interface UpdateSocialMediaDTO {
  /**
   * @minLength 0
   * @maxLength 150
   */
  facebook?: string;
  /**
   * @minLength 0
   * @maxLength 150
   */
  twitter?: string;
  /**
   * @minLength 0
   * @maxLength 150
   */
  linkedin?: string;
  /**
   * @minLength 0
   * @maxLength 150
   */
  instagram?: string;
}

export interface UpdatePasswordDTO {
  /** @minLength 1 */
  current_password: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  new_password: string;
}

export interface UpdateNewsletterDTO {
  newsletter_accepted: boolean;
}

export interface UpdateUserLanguageDTO {
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface UpdateUserLabNameDTO {
  /**
   * @minLength 0
   * @maxLength 20
   */
  lab_name?: string;
}

export interface UpdateUserLabLogoDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  lab_logo?: string;
}

export interface UpdateProfileInfoDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  /**
   * @minLength 0
   * @maxLength 140
   */
  bio?: string;
}

export interface UpdateExtraDTO {
  strateegia_usage: "WORK" | "PERSONAL" | "EDUCATION";
  acting: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discover_strateegia: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface UpdateStrateegiaUsageDTO {
  strateegia_usage: "WORK" | "PERSONAL" | "EDUCATION";
}

export interface UpdateDiscoverDTO {
  discover_strateegia: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface UpdateActingDTO {
  acting: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
}

export interface UpdateUserEmailDTO {
  /** @minLength 1 */
  email: string;
}

export interface UpdateUserAvatarDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  avatar_url?: string;
}

export interface UpdateForceTwoFactorDTO {
  enabled: boolean;
}

export interface PageUserSummaryResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: UserSummaryResponseDTO[];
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
  unpaged?: boolean;
  paged?: boolean;
  /** @format int32 */
  page_size?: number;
  /** @format int32 */
  page_number?: number;
}

export interface SortObject {
  empty?: boolean;
  unsorted?: boolean;
  sorted?: boolean;
}

export interface UserSummaryResponseDTO {
  id: string;
  name: string;
  username: string;
  bio?: string;
  avatar_url?: string;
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

export interface NetworkOtherUserResponseDTO {
  user: Profile;
  following: boolean;
}

export interface PageNetworkOtherUserResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: NetworkOtherUserResponseDTO[];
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

export interface PageUserResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: UserResponseDTO[];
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

export interface Plan {
  /** @format int32 */
  project_limit?: number;
  /** @format int32 */
  sharing_limit?: number;
  type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  id?: string;
  /** @format date-time */
  final_date?: string;
  /** @format date-time */
  updated_at?: string;
  is_sharing_enabled: boolean;
}

export interface UserSummaryInfoResponseDTO {
  name?: string;
  email?: string;
  lab_name?: string;
  plan: Plan;
  /** @format int32 */
  credits: number;
}

export interface PublicProfileVO {
  user: Profile;
  social_media: SocialMedia;
  has_public_projects: boolean;
  has_public_assistants: boolean;
  has_public_kits: boolean;
  has_public_templates: boolean;
  following: boolean;
  follows_me: boolean;
  /** @format int64 */
  followers_count: number;
  /** @format int64 */
  following_count: number;
}

export interface AccountOwnerParticipationResponseDTO {
  id: string;
  name: string;
  username: string;
  lab_name?: string;
  avatar_url?: string;
  lab_logo?: string;
  lab_custom_subdomain?: string;
}

export interface PageNetworkResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: NetworkResponseDTO[];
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

export interface FeedItemResponseDTO {
  id: string;
  user_id: string;
  source_id: string;
  source_type: "ASSISTANT" | "TEMPLATE" | "KIT";
  source_name: string;
  author_id: string;
  event_type: string;
  /** @format date-time */
  created_at?: string;
}

export interface PageFeedItemResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: FeedItemResponseDTO[];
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

export interface CreditUsageDTO {
  description: string;
  /** @format double */
  price: number;
  /** @format int32 */
  credit_amount: number;
  /** @format int32 */
  credit_balance: number;
  type: string;
  via?: string;
  /** @format date-time */
  created_at: string;
}

export interface PageCreditUsageDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CreditUsageDTO[];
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

export interface PageCredentialResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CredentialResponseDTO[];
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

export interface TwoFactorStatusResponseDTO {
  two_factor_enabled: boolean;
  forced_by_lab: boolean;
}

export interface PageNewsResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: NewsResponseDTO[];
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

export interface NewsInteractionSummaryResponseDTO {
  /** @format int32 */
  count: number;
}

export interface MyTeamLabDTO {
  admin: UserTeamDTO;
  team: UserTeamDTO[];
}

export interface UserTeamDTO {
  id?: string;
  name: string;
  username: string;
  avatar_url?: string;
  /** @format int64 */
  journey_count: number;
}

export interface PageAccountShareMember {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: AccountShareMember[];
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

export interface PageCreditRecurrenceResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CreditRecurrenceResponseDTO[];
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

export interface PageRecurrenceMemberDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: RecurrenceMemberDTO[];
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

export interface Simple {
  id: string;
  name: string;
  logo_url: string;
  authorization_endpoint: string;
  scope: string[];
  client_id: string;
  redirect_uri: string;
}

export interface AuthProviderTokenExchangeDTO {
  registered: boolean;
  name?: string;
  email?: string;
  access_token?: string;
  refresh_token?: string;
  /** @format int64 */
  expires_in?: number;
  external_id?: string;
}

export namespace V1 {
  /**
   * No description
   * @tags user-role-controller
   * @name UpdatePermission
   * @request PUT:/v1/user/{id}/permission
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdatePermission {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UserRoleDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-role-controller
   * @name RemovePermission
   * @request DELETE:/v1/user/{id}/permission
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemovePermission {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UserRoleDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags password-recovery-controller
   * @name PasswordRecoverySetPassword
   * @request PUT:/v1/user/password-recovery/password
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace PasswordRecoverySetPassword {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdatePasswordRecoveryDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags password-recovery-controller
   * @name PasswordRecoverySetHash
   * @request PUT:/v1/user/password-recovery/hash
   * @secure
   * @response `200` `PasswordRecoveryHashResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace PasswordRecoverySetHash {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = RequestHashPasswordRecoveryDTO;
    export type RequestHeaders = {};
    export type ResponseBody = PasswordRecoveryHashResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetUserById
   * @request GET:/v1/user/me
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUserById {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name Update
   * @request PUT:/v1/user/me
   * @deprecated
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Update {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserInfoDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name DeleteUser
   * @request DELETE:/v1/user/me
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteUser {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name KeepMembersOnDowngrade
   * @request PUT:/v1/user/me/sharing/keep
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace KeepMembersOnDowngrade {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = KeepUsersOnDowngradeDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetEmailNotification
   * @request GET:/v1/user/me/email-notification
   * @secure
   * @response `200` `EmailNotificationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetEmailNotification {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EmailNotificationDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateEmailNotification
   * @request PUT:/v1/user/me/email-notification
   * @secure
   * @response `200` `EmailNotificationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateEmailNotification {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateEmailNotificationDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EmailNotificationDTO;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name GetLabSharingLink
   * @request GET:/v1/user/lab/sharing/link
   * @secure
   * @response `200` `SharingLinkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetLabSharingLink {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SharingLinkResponseDTO;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name UpdateLabSharingLinkExpiration
   * @request PUT:/v1/user/lab/sharing/link
   * @secure
   * @response `200` `SharingLinkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateLabSharingLinkExpiration {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSharingLinkDTO;
    export type RequestHeaders = {};
    export type ResponseBody = SharingLinkResponseDTO;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name GenerateLabSharingLink
   * @request POST:/v1/user/lab/sharing/link
   * @secure
   * @response `201` `SharingLinkResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GenerateLabSharingLink {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSharingLinkDTO;
    export type RequestHeaders = {};
    export type ResponseBody = SharingLinkResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name UpdateNewsByActing
   * @request PUT:/v1/news/{newsId}
   * @secure
   * @response `200` `NewsResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateNewsByActing {
    export type RequestParams = {
      newsId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateNewsDTO;
    export type RequestHeaders = {};
    export type ResponseBody = NewsResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name DeleteNewsByActing
   * @request DELETE:/v1/news/{newsId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteNewsByActing {
    export type RequestParams = {
      newsId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetMyGlossary
   * @request GET:/v1/lab/glossary
   * @secure
   * @response `200` `Glossary` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyGlossary {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Glossary;
  }

  /**
   * No description
   * @tags lab-controller
   * @name UpdateGlossary
   * @request PUT:/v1/lab/glossary
   * @secure
   * @response `200` `Glossary` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateGlossary {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GlossaryTermsRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = Glossary;
  }

  /**
   * No description
   * @tags lab-controller
   * @name CreateGlossary
   * @request POST:/v1/lab/glossary
   * @secure
   * @response `201` `Glossary` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateGlossary {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GlossaryTermsRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = Glossary;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name UpdateCreditRecurrence
   * @request PUT:/v1/credit-recurrences/{id}
   * @secure
   * @response `200` `CreditRecurrenceResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateCreditRecurrence {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreditRecurrenceRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CreditRecurrenceResponseDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name DeleteCreditRecurrence
   * @request DELETE:/v1/credit-recurrences/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteCreditRecurrence {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name UpdateAuthProvider
   * @request PUT:/v1/auth/provider/{id}
   * @secure
   * @response `202` `AuthProviderDTO` Accepted
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateAuthProvider {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AuthProviderDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AuthProviderDTO;
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name DeleteAuthProvider
   * @request DELETE:/v1/auth/provider/{id}
   * @secure
   * @response `204` `AuthProviderDTO` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteAuthProvider {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AuthProviderDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name Save
   * @request POST:/v1/user/signup
   * @secure
   * @response `201` `UserResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Save {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUserDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name ProviderSave
   * @request POST:/v1/user/providersignup
   * @secure
   * @response `201` `UserResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ProviderSave {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProviderUserDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags password-recovery-controller
   * @name PasswordRecovery
   * @request POST:/v1/user/password-recovery
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace PasswordRecovery {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = RequestPasswordRecoveryDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name ShareAccountWithUsers
   * @request POST:/v1/user/me/sharing
   * @secure
   * @response `201` `UserResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ShareAccountWithUsers {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ShareAccountWithUsersDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name Follow
   * @request POST:/v1/user/me/network/{id}/follow
   * @secure
   * @response `201` `NetworkResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Follow {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NetworkResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name Feedback
   * @request POST:/v1/user/me/feedback
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Feedback {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = FeedbackScoreDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags credential-controller
   * @name GetCredentialByUserId
   * @request GET:/v1/user/me/credential
   * @secure
   * @response `200` `PageCredentialResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetCredentialByUserId {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCredentialResponseDTO;
  }

  /**
   * No description
   * @tags credential-controller
   * @name Save1
   * @request POST:/v1/user/me/credential
   * @secure
   * @response `201` `CredentialResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Save1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCredentialDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CredentialResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateAvatar
   * @request POST:/v1/user/me/avatar
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateAvatar {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = {
      /** @format binary */
      avatar: File;
    };
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name DeleteAvatar
   * @request DELETE:/v1/user/me/avatar
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteAvatar {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateAvatar1
   * @request PATCH:/v1/user/me/avatar
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateAvatar1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserAvatarDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name JoinViaSharingLink
   * @request POST:/v1/user/lab/sharing/link/{code}/join
   * @secure
   * @response `200` `AccountShareMember` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace JoinViaSharingLink {
    export type RequestParams = {
      code: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountShareMember;
  }

  /**
   * No description
   * @tags email-validation-controller
   * @name ValidateCode
   * @request POST:/v1/user/email-validation/verify
   * @secure
   * @response `200` `EmailValidationVerificationResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ValidateCode {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = VerifyEmailValidationCodeRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EmailValidationVerificationResponseDTO;
  }

  /**
   * No description
   * @tags email-validation-controller
   * @name StartEmailValidation
   * @request POST:/v1/user/email-validation/request
   * @secure
   * @response `201` `StartEmailValidationResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace StartEmailValidation {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = EmailValidationRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StartEmailValidationResponseDTO;
  }

  /**
   * No description
   * @tags two-factor-controller
   * @name Resend
   * @request POST:/v1/user/2fa/resend
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Resend {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags two-factor-controller
   * @name Enable
   * @request POST:/v1/user/2fa/enable
   * @secure
   * @response `201` `TwoFactorChallengeResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Enable {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TwoFactorChallengeResponseDTO;
  }

  /**
   * No description
   * @tags two-factor-controller
   * @name ConfirmEnable
   * @request POST:/v1/user/2fa/enable/confirm
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ConfirmEnable {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TwoFactorVerifyDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags two-factor-controller
   * @name Disable
   * @request POST:/v1/user/2fa/disable
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Disable {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TwoFactorDisableDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name GetNewsByJourneyIds
   * @request GET:/v1/news
   * @secure
   * @response `200` `PageNewsResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetNewsByJourneyIds {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
      /** @uniqueItems true */
      journeyIds?: string[];
      acting?: (
        | "BUSINESS_OWNER"
        | "PRINCIPAL"
        | "TEAM_LEADER"
        | "TEAM_MEMBER"
        | "FREELANCER"
        | "TEACHER"
        | "STUDENT"
      )[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNewsResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name CreateNewsActing
   * @request POST:/v1/news
   * @secure
   * @response `201` `NewsResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateNewsActing {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateNewsDTO;
    export type RequestHeaders = {};
    export type ResponseBody = NewsResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name AddNewsInteraction
   * @request POST:/v1/news/{newsId}/interaction
   * @secure
   * @response `201` `NewsInteractionResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddNewsInteraction {
    export type RequestParams = {
      newsId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NewsInteractionResponseDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name ListCreditRecurrences
   * @request GET:/v1/credit-recurrences
   * @secure
   * @response `200` `PageCreditRecurrenceResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListCreditRecurrences {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCreditRecurrenceResponseDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name CreateCreditRecurrence
   * @request POST:/v1/credit-recurrences
   * @secure
   * @response `201` `CreditRecurrenceResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateCreditRecurrence {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreditRecurrenceRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CreditRecurrenceResponseDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name ValidateExternalToken
   * @request POST:/v1/auth/validate-external-token
   * @secure
   * @response `200` `DecodedExternalTokenResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ValidateExternalToken {
    export type RequestParams = {};
    export type RequestQuery = {
      accountId: string;
      payload: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DecodedExternalTokenResponseDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name SignIn
   * @request POST:/v1/auth/signin
   * @secure
   * @response `200` `object` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace SignIn {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SignInDTO;
    export type RequestHeaders = {};
    export type ResponseBody = object;
  }

  /**
   * No description
   * @tags auth-controller
   * @name RefreshToken
   * @request POST:/v1/auth/refresh
   * @secure
   * @response `200` `JWTResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RefreshToken {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = RefreshTokenDTO;
    export type RequestHeaders = {};
    export type ResponseBody = JWTResponseDTO;
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name List
   * @request GET:/v1/auth/provider
   * @secure
   * @response `200` `(AuthProviderDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace List {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AuthProviderDTO[];
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name Create
   * @request POST:/v1/auth/provider
   * @secure
   * @response `201` `AuthProviderDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Create {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = AuthProviderDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AuthProviderDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name LogOut
   * @request POST:/v1/auth/logout
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace LogOut {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags auth-controller
   * @name Api
   * @request POST:/v1/auth/api
   * @secure
   * @response `200` `JWTResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Api {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {
      "x-api-key": string;
    };
    export type ResponseBody = JWTResponseDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name VerifyTwoFactor
   * @request POST:/v1/auth/2fa/verify
   * @secure
   * @response `200` `JWTResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace VerifyTwoFactor {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TwoFactorVerifyDTO;
    export type RequestHeaders = {};
    export type ResponseBody = JWTResponseDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name ResendTwoFactor
   * @request POST:/v1/auth/2fa/resend
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ResendTwoFactor {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TwoFactorResendDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateUserLabSubdomain
   * @request PATCH:/v1/user/{userId}/lab/custom-subdomain
   * @secure
   * @response `200` `LabDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateUserLabSubdomain {
    export type RequestParams = {
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLabSubdomainDTO;
    export type RequestHeaders = {};
    export type ResponseBody = LabDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateUsersPlanType
   * @request PATCH:/v1/user/plan-type
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateUsersPlanType {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdatePlanTypeDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateUsername
   * @request PATCH:/v1/user/me/username
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateUsername {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUsernameDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateTerm
   * @request PATCH:/v1/user/me/term
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateTerm {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserTermDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateSocialMedia
   * @request PATCH:/v1/user/me/social-media
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateSocialMedia {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateSocialMediaDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdatePassword
   * @request PATCH:/v1/user/me/password
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdatePassword {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdatePasswordDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateNewsletterAccepted
   * @request PATCH:/v1/user/me/newsletter/update
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateNewsletterAccepted {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateNewsletterDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateLanguage
   * @request PATCH:/v1/user/me/language
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateLanguage {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserLanguageDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateLabName
   * @request PATCH:/v1/user/me/lab-name
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateLabName {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserLabNameDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateLabLogo
   * @request PATCH:/v1/user/me/lab-logo
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateLabLogo {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserLabLogoDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateProfileInfo
   * @request PATCH:/v1/user/me/info
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateProfileInfo {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateProfileInfoDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateInfos
   * @request PATCH:/v1/user/me/extra
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateInfos {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateExtraDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateStrateegiaUsage
   * @request PATCH:/v1/user/me/extra/strateegiausage
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateStrateegiaUsage {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateStrateegiaUsageDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateDiscover
   * @request PATCH:/v1/user/me/extra/discover
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDiscover {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateDiscoverDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateActing
   * @request PATCH:/v1/user/me/extra/acting
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateActing {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateActingDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name UpdateEmail
   * @request PATCH:/v1/user/me/email
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateEmail {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserEmailDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lab-controller
   * @name UpdateForceTwoFactorForLabMembers
   * @request PATCH:/v1/lab/me/two-factor-enforcement
   * @secure
   * @response `200` `LabDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateForceTwoFactorForLabMembers {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateForceTwoFactorDTO;
    export type RequestHeaders = {};
    export type ResponseBody = LabDTO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name UpdateLabSubdomain
   * @request PATCH:/v1/lab/me/custom-subdomain
   * @secure
   * @response `200` `LabDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateLabSubdomain {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateLabSubdomainDTO;
    export type RequestHeaders = {};
    export type ResponseBody = LabDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name Resume
   * @request PATCH:/v1/credit-recurrences/{id}/resume
   * @secure
   * @response `200` `CreditRecurrenceResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Resume {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CreditRecurrenceResponseDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name Pause
   * @request PATCH:/v1/credit-recurrences/{id}/pause
   * @secure
   * @response `200` `CreditRecurrenceResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Pause {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CreditRecurrenceResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetAllByNameOrUsernameOrEmail
   * @request GET:/v1/user
   * @secure
   * @response `200` `PageUserSummaryResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllByNameOrUsernameOrEmail {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      "ignore-ids"?: string[];
      journeyId?: string;
      /** @default "" */
      email?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageUserSummaryResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetById
   * @request GET:/v1/user/{id}
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name GetFollowingByUser
   * @request GET:/v1/user/{id}/network/following
   * @secure
   * @response `200` `PageNetworkOtherUserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetFollowingByUser {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNetworkOtherUserResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name GetFollowersByUser
   * @request GET:/v1/user/{id}/network/followers
   * @secure
   * @response `200` `PageNetworkOtherUserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetFollowersByUser {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNetworkOtherUserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetUsersByExtra
   * @request GET:/v1/user/users/get-by-extra
   * @secure
   * @response `200` `PageUserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUsersByExtra {
    export type RequestParams = {};
    export type RequestQuery = {
      strateegiaUsage?: string;
      acting?: string;
      discoverStrateegia?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageUserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetUserByEmailOrUserName
   * @request GET:/v1/user/users/find-by-email-or-username
   * @secure
   * @response `200` `(UserSummaryInfoResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUserByEmailOrUserName {
    export type RequestParams = {};
    export type RequestQuery = {
      q?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserSummaryInfoResponseDTO[];
  }

  /**
   * No description
   * @tags network-controller
   * @name GetPublicProfile
   * @request GET:/v1/user/network/profile/{username}
   * @secure
   * @response `200` `PublicProfileVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetPublicProfile {
    export type RequestParams = {
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PublicProfileVO;
  }

  /**
   * No description
   * @tags support-role-controller
   * @name GetMySupportRoles
   * @request GET:/v1/user/me/support-roles
   * @secure
   * @response `200` `(UserSupportRoleResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMySupportRoles {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserSupportRoleResponseDTO[];
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name GetAllAccountsSharingParticipation
   * @request GET:/v1/user/me/sharing/participation
   * @secure
   * @response `200` `(AccountOwnerParticipationResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllAccountsSharingParticipation {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountOwnerParticipationResponseDTO[];
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name GetAccountSharingParticipationInfo
   * @request GET:/v1/user/me/sharing/participation/{accountOwnerUserId}
   * @secure
   * @response `200` `AccountOwnerParticipationResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAccountSharingParticipationInfo {
    export type RequestParams = {
      accountOwnerUserId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountOwnerParticipationResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name GetMyFollowing
   * @request GET:/v1/user/me/network/following
   * @secure
   * @response `200` `PageNetworkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyFollowing {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNetworkResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name GetMyFollowers
   * @request GET:/v1/user/me/network/followers
   * @secure
   * @response `200` `PageNetworkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyFollowers {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNetworkResponseDTO;
  }

  /**
   * No description
   * @tags feed-controller
   * @name GetMyFeed
   * @request GET:/v1/user/me/feed
   * @secure
   * @response `200` `PageFeedItemResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyFeed {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageFeedItemResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetUserCredits
   * @request GET:/v1/user/me/credits
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUserCredits {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags user-controller
   * @name GetCreditsUsage
   * @request GET:/v1/user/me/credits/usage
   * @secure
   * @response `200` `PageCreditUsageDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetCreditsUsage {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCreditUsageDTO;
  }

  /**
   * No description
   * @tags two-factor-controller
   * @name Status
   * @request GET:/v1/user/2fa/status
   * @secure
   * @response `200` `TwoFactorStatusResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Status {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TwoFactorStatusResponseDTO;
  }

  /**
   * No description
   * @tags plan-controller
   * @name GetAllPlans
   * @request GET:/v1/plan
   * @secure
   * @response `200` `(PlanResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllPlans {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PlanResponseDTO[];
  }

  /**
   * No description
   * @tags plan-controller
   * @name GetDefaultPlan
   * @request GET:/v1/plan/default-plan/internal
   * @secure
   * @response `200` `PlanResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetDefaultPlan {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PlanResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name GetInteractionNews
   * @request GET:/v1/news/{newsId}/interactions
   * @secure
   * @response `200` `NewsInteractionSummaryResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetInteractionNews {
    export type RequestParams = {
      newsId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NewsInteractionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name GetNewsByActing
   * @request GET:/v1/news/me
   * @secure
   * @response `200` `PageNewsResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetNewsByActing {
    export type RequestParams = {};
    export type RequestQuery = {
      subdomain?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNewsResponseDTO;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name GetNewsByActing1
   * @request GET:/v1/news/me/{labId}
   * @secure
   * @response `200` `PageNewsResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetNewsByActing1 {
    export type RequestParams = {
      labId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageNewsResponseDTO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetTeamInLab
   * @request GET:/v1/lab/{id}/team
   * @secure
   * @response `200` `MyTeamLabDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetTeamInLab {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MyTeamLabDTO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetAllSubdomains
   * @request GET:/v1/lab/subdomains
   * @secure
   * @response `200` `(LabDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllSubdomains {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LabDTO[];
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetSharingsInMyLab
   * @request GET:/v1/lab/sharings
   * @secure
   * @response `200` `PageAccountShareMember` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetSharingsInMyLab {
    export type RequestParams = {};
    export type RequestQuery = {
      query?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageAccountShareMember;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetMyTeamInMyLab
   * @request GET:/v1/lab/me/team
   * @secure
   * @response `200` `MyTeamLabDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyTeamInMyLab {
    export type RequestParams = {};
    export type RequestQuery = {
      subdomain?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MyTeamLabDTO;
  }

  /**
   * No description
   * @tags credit-recurrence-controller
   * @name ListMembers
   * @request GET:/v1/credit-recurrences/{id}/members
   * @secure
   * @response `200` `PageRecurrenceMemberDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListMembers {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageRecurrenceMemberDTO;
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name GetPublicProviders
   * @request GET:/v1/auth/provider/public
   * @secure
   * @response `200` `(Simple)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetPublicProviders {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Simple[];
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name GetProviderByDomain
   * @request GET:/v1/auth/provider/by-domain
   * @secure
   * @response `200` `Simple` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetProviderByDomain {
    export type RequestParams = {};
    export type RequestQuery = {
      domain: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Simple;
  }

  /**
   * No description
   * @tags auth-controller
   * @name ExchangeProviderAuthorizationCode
   * @request GET:/v1/auth/code
   * @secure
   * @response `200` `AuthProviderTokenExchangeDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ExchangeProviderAuthorizationCode {
    export type RequestParams = {};
    export type RequestQuery = {
      providerId: string;
      code: string;
      redirectUri: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AuthProviderTokenExchangeDTO;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name RemoveMemberFromSharingAccount
   * @request DELETE:/v1/user/me/sharing/{userId}
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveMemberFromSharingAccount {
    export type RequestParams = {
      userId: string;
    };
    export type RequestQuery = {
      removeFromProjects?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name LeaveAccountSharingParticipation
   * @request DELETE:/v1/user/me/sharing/participation/{accountSharingUserId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace LeaveAccountSharingParticipation {
    export type RequestParams = {
      accountSharingUserId: string;
    };
    export type RequestQuery = {
      leaveProjects?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags network-controller
   * @name Unfollow
   * @request DELETE:/v1/user/me/network/{id}/unfollow
   * @secure
   * @response `200` `NetworkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Unfollow {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NetworkResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name RemoveFollower
   * @request DELETE:/v1/user/me/network/{id}/remove
   * @secure
   * @response `200` `NetworkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveFollower {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NetworkResponseDTO;
  }

  /**
   * No description
   * @tags credential-controller
   * @name Delete
   * @request DELETE:/v1/user/me/credential/{id}
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Delete {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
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
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/users",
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
 * @title Strateegia Users - Api Documentation
 * @version 2.10.0
 * @license
 * @baseUrl https://api.strateegia.digital/users
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to users of the strateegia.digital platform
 */
export class Users<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags user-role-controller
     * @name UpdatePermission
     * @request PUT:/v1/user/{id}/permission
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updatePermission: (id: string, data: UserRoleDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/${id}/permission`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-role-controller
     * @name RemovePermission
     * @request DELETE:/v1/user/{id}/permission
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removePermission: (id: string, data: UserRoleDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/${id}/permission`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags password-recovery-controller
     * @name PasswordRecoverySetPassword
     * @request PUT:/v1/user/password-recovery/password
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    passwordRecoverySetPassword: (data: UpdatePasswordRecoveryDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/password-recovery/password`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags password-recovery-controller
     * @name PasswordRecoverySetHash
     * @request PUT:/v1/user/password-recovery/hash
     * @secure
     * @response `200` `PasswordRecoveryHashResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    passwordRecoverySetHash: (data: RequestHashPasswordRecoveryDTO, params: RequestParams = {}) =>
      this.request<PasswordRecoveryHashResponseDTO, void>({
        path: `/v1/user/password-recovery/hash`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetUserById
     * @request GET:/v1/user/me
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUserById: (params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name Update
     * @request PUT:/v1/user/me
     * @deprecated
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    update: (data: UpdateUserInfoDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name DeleteUser
     * @request DELETE:/v1/user/me
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteUser: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name KeepMembersOnDowngrade
     * @request PUT:/v1/user/me/sharing/keep
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    keepMembersOnDowngrade: (data: KeepUsersOnDowngradeDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/sharing/keep`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetEmailNotification
     * @request GET:/v1/user/me/email-notification
     * @secure
     * @response `200` `EmailNotificationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEmailNotification: (params: RequestParams = {}) =>
      this.request<EmailNotificationDTO, void>({
        path: `/v1/user/me/email-notification`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateEmailNotification
     * @request PUT:/v1/user/me/email-notification
     * @secure
     * @response `200` `EmailNotificationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateEmailNotification: (data: UpdateEmailNotificationDTO, params: RequestParams = {}) =>
      this.request<EmailNotificationDTO, void>({
        path: `/v1/user/me/email-notification`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name GetLabSharingLink
     * @request GET:/v1/user/lab/sharing/link
     * @secure
     * @response `200` `SharingLinkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getLabSharingLink: (params: RequestParams = {}) =>
      this.request<SharingLinkResponseDTO, void>({
        path: `/v1/user/lab/sharing/link`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name UpdateLabSharingLinkExpiration
     * @request PUT:/v1/user/lab/sharing/link
     * @secure
     * @response `200` `SharingLinkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateLabSharingLinkExpiration: (data: CreateSharingLinkDTO, params: RequestParams = {}) =>
      this.request<SharingLinkResponseDTO, void>({
        path: `/v1/user/lab/sharing/link`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name GenerateLabSharingLink
     * @request POST:/v1/user/lab/sharing/link
     * @secure
     * @response `201` `SharingLinkResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generateLabSharingLink: (data: CreateSharingLinkDTO, params: RequestParams = {}) =>
      this.request<SharingLinkResponseDTO, void>({
        path: `/v1/user/lab/sharing/link`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name UpdateNewsByActing
     * @request PUT:/v1/news/{newsId}
     * @secure
     * @response `200` `NewsResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateNewsByActing: (newsId: string, data: UpdateNewsDTO, params: RequestParams = {}) =>
      this.request<NewsResponseDTO, void>({
        path: `/v1/news/${newsId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name DeleteNewsByActing
     * @request DELETE:/v1/news/{newsId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteNewsByActing: (newsId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/news/${newsId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetMyGlossary
     * @request GET:/v1/lab/glossary
     * @secure
     * @response `200` `Glossary` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyGlossary: (params: RequestParams = {}) =>
      this.request<Glossary, void>({
        path: `/v1/lab/glossary`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name UpdateGlossary
     * @request PUT:/v1/lab/glossary
     * @secure
     * @response `200` `Glossary` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateGlossary: (data: GlossaryTermsRequestDTO, params: RequestParams = {}) =>
      this.request<Glossary, void>({
        path: `/v1/lab/glossary`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name CreateGlossary
     * @request POST:/v1/lab/glossary
     * @secure
     * @response `201` `Glossary` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createGlossary: (data: GlossaryTermsRequestDTO, params: RequestParams = {}) =>
      this.request<Glossary, void>({
        path: `/v1/lab/glossary`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name UpdateCreditRecurrence
     * @request PUT:/v1/credit-recurrences/{id}
     * @secure
     * @response `200` `CreditRecurrenceResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateCreditRecurrence: (id: string, data: CreditRecurrenceRequestDTO, params: RequestParams = {}) =>
      this.request<CreditRecurrenceResponseDTO, void>({
        path: `/v1/credit-recurrences/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name DeleteCreditRecurrence
     * @request DELETE:/v1/credit-recurrences/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteCreditRecurrence: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/credit-recurrences/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name UpdateAuthProvider
     * @request PUT:/v1/auth/provider/{id}
     * @secure
     * @response `202` `AuthProviderDTO` Accepted
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateAuthProvider: (id: string, data: AuthProviderDTO, params: RequestParams = {}) =>
      this.request<AuthProviderDTO, void>({
        path: `/v1/auth/provider/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name DeleteAuthProvider
     * @request DELETE:/v1/auth/provider/{id}
     * @secure
     * @response `204` `AuthProviderDTO` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteAuthProvider: (id: string, params: RequestParams = {}) =>
      this.request<AuthProviderDTO, void>({
        path: `/v1/auth/provider/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name Save
     * @request POST:/v1/user/signup
     * @secure
     * @response `201` `UserResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    save: (data: CreateUserDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/signup`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name ProviderSave
     * @request POST:/v1/user/providersignup
     * @secure
     * @response `201` `UserResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    providerSave: (data: CreateProviderUserDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/providersignup`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags password-recovery-controller
     * @name PasswordRecovery
     * @request POST:/v1/user/password-recovery
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    passwordRecovery: (data: RequestPasswordRecoveryDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/password-recovery`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name ShareAccountWithUsers
     * @request POST:/v1/user/me/sharing
     * @secure
     * @response `201` `UserResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    shareAccountWithUsers: (data: ShareAccountWithUsersDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/sharing`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name Follow
     * @request POST:/v1/user/me/network/{id}/follow
     * @secure
     * @response `201` `NetworkResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    follow: (id: string, params: RequestParams = {}) =>
      this.request<NetworkResponseDTO, void>({
        path: `/v1/user/me/network/${id}/follow`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name Feedback
     * @request POST:/v1/user/me/feedback
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    feedback: (data: FeedbackScoreDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me/feedback`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credential-controller
     * @name GetCredentialByUserId
     * @request GET:/v1/user/me/credential
     * @secure
     * @response `200` `PageCredentialResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCredentialByUserId: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCredentialResponseDTO, void>({
        path: `/v1/user/me/credential`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credential-controller
     * @name Save1
     * @request POST:/v1/user/me/credential
     * @secure
     * @response `201` `CredentialResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    save1: (data: CreateCredentialDTO, params: RequestParams = {}) =>
      this.request<CredentialResponseDTO, void>({
        path: `/v1/user/me/credential`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateAvatar
     * @request POST:/v1/user/me/avatar
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateAvatar: (
      data: {
        /** @format binary */
        avatar: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/avatar`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name DeleteAvatar
     * @request DELETE:/v1/user/me/avatar
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteAvatar: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me/avatar`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateAvatar1
     * @request PATCH:/v1/user/me/avatar
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateAvatar1: (data: UpdateUserAvatarDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/avatar`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name JoinViaSharingLink
     * @request POST:/v1/user/lab/sharing/link/{code}/join
     * @secure
     * @response `200` `AccountShareMember` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    joinViaSharingLink: (code: string, params: RequestParams = {}) =>
      this.request<AccountShareMember, void>({
        path: `/v1/user/lab/sharing/link/${code}/join`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags email-validation-controller
     * @name ValidateCode
     * @request POST:/v1/user/email-validation/verify
     * @secure
     * @response `200` `EmailValidationVerificationResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    validateCode: (data: VerifyEmailValidationCodeRequestDTO, params: RequestParams = {}) =>
      this.request<EmailValidationVerificationResponseDTO, void>({
        path: `/v1/user/email-validation/verify`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags email-validation-controller
     * @name StartEmailValidation
     * @request POST:/v1/user/email-validation/request
     * @secure
     * @response `201` `StartEmailValidationResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    startEmailValidation: (data: EmailValidationRequestDTO, params: RequestParams = {}) =>
      this.request<StartEmailValidationResponseDTO, void>({
        path: `/v1/user/email-validation/request`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags two-factor-controller
     * @name Resend
     * @request POST:/v1/user/2fa/resend
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    resend: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/2fa/resend`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags two-factor-controller
     * @name Enable
     * @request POST:/v1/user/2fa/enable
     * @secure
     * @response `201` `TwoFactorChallengeResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enable: (params: RequestParams = {}) =>
      this.request<TwoFactorChallengeResponseDTO, void>({
        path: `/v1/user/2fa/enable`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags two-factor-controller
     * @name ConfirmEnable
     * @request POST:/v1/user/2fa/enable/confirm
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    confirmEnable: (data: TwoFactorVerifyDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/2fa/enable/confirm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags two-factor-controller
     * @name Disable
     * @request POST:/v1/user/2fa/disable
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disable: (data: TwoFactorDisableDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/2fa/disable`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name GetNewsByJourneyIds
     * @request GET:/v1/news
     * @secure
     * @response `200` `PageNewsResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getNewsByJourneyIds: (
      query: {
        pageable: Pageable;
        /** @uniqueItems true */
        journeyIds?: string[];
        acting?: (
          | "BUSINESS_OWNER"
          | "PRINCIPAL"
          | "TEAM_LEADER"
          | "TEAM_MEMBER"
          | "FREELANCER"
          | "TEACHER"
          | "STUDENT"
        )[];
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNewsResponseDTO, void>({
        path: `/v1/news`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name CreateNewsActing
     * @request POST:/v1/news
     * @secure
     * @response `201` `NewsResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createNewsActing: (data: CreateNewsDTO, params: RequestParams = {}) =>
      this.request<NewsResponseDTO, void>({
        path: `/v1/news`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name AddNewsInteraction
     * @request POST:/v1/news/{newsId}/interaction
     * @secure
     * @response `201` `NewsInteractionResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addNewsInteraction: (newsId: string, params: RequestParams = {}) =>
      this.request<NewsInteractionResponseDTO, void>({
        path: `/v1/news/${newsId}/interaction`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name ListCreditRecurrences
     * @request GET:/v1/credit-recurrences
     * @secure
     * @response `200` `PageCreditRecurrenceResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listCreditRecurrences: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCreditRecurrenceResponseDTO, void>({
        path: `/v1/credit-recurrences`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name CreateCreditRecurrence
     * @request POST:/v1/credit-recurrences
     * @secure
     * @response `201` `CreditRecurrenceResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createCreditRecurrence: (data: CreditRecurrenceRequestDTO, params: RequestParams = {}) =>
      this.request<CreditRecurrenceResponseDTO, void>({
        path: `/v1/credit-recurrences`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name ValidateExternalToken
     * @request POST:/v1/auth/validate-external-token
     * @secure
     * @response `200` `DecodedExternalTokenResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    validateExternalToken: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<DecodedExternalTokenResponseDTO, void>({
        path: `/v1/auth/validate-external-token`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name SignIn
     * @request POST:/v1/auth/signin
     * @secure
     * @response `200` `object` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    signIn: (data: SignInDTO, params: RequestParams = {}) =>
      this.request<object, void>({
        path: `/v1/auth/signin`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name RefreshToken
     * @request POST:/v1/auth/refresh
     * @secure
     * @response `200` `JWTResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    refreshToken: (data: RefreshTokenDTO, params: RequestParams = {}) =>
      this.request<JWTResponseDTO, void>({
        path: `/v1/auth/refresh`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name List
     * @request GET:/v1/auth/provider
     * @secure
     * @response `200` `(AuthProviderDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    list: (params: RequestParams = {}) =>
      this.request<AuthProviderDTO[], void>({
        path: `/v1/auth/provider`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name Create
     * @request POST:/v1/auth/provider
     * @secure
     * @response `201` `AuthProviderDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    create: (data: AuthProviderDTO, params: RequestParams = {}) =>
      this.request<AuthProviderDTO, void>({
        path: `/v1/auth/provider`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name LogOut
     * @request POST:/v1/auth/logout
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    logOut: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/auth/logout`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name Api
     * @request POST:/v1/auth/api
     * @secure
     * @response `200` `JWTResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    api: (params: RequestParams = {}) =>
      this.request<JWTResponseDTO, void>({
        path: `/v1/auth/api`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name VerifyTwoFactor
     * @request POST:/v1/auth/2fa/verify
     * @secure
     * @response `200` `JWTResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    verifyTwoFactor: (data: TwoFactorVerifyDTO, params: RequestParams = {}) =>
      this.request<JWTResponseDTO, void>({
        path: `/v1/auth/2fa/verify`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name ResendTwoFactor
     * @request POST:/v1/auth/2fa/resend
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    resendTwoFactor: (data: TwoFactorResendDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/auth/2fa/resend`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateUserLabSubdomain
     * @request PATCH:/v1/user/{userId}/lab/custom-subdomain
     * @secure
     * @response `200` `LabDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateUserLabSubdomain: (userId: string, data: UpdateLabSubdomainDTO, params: RequestParams = {}) =>
      this.request<LabDTO, void>({
        path: `/v1/user/${userId}/lab/custom-subdomain`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateUsersPlanType
     * @request PATCH:/v1/user/plan-type
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateUsersPlanType: (data: UpdatePlanTypeDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/plan-type`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateUsername
     * @request PATCH:/v1/user/me/username
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateUsername: (data: UpdateUsernameDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/username`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateTerm
     * @request PATCH:/v1/user/me/term
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateTerm: (data: UpdateUserTermDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/term`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateSocialMedia
     * @request PATCH:/v1/user/me/social-media
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateSocialMedia: (data: UpdateSocialMediaDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/social-media`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdatePassword
     * @request PATCH:/v1/user/me/password
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updatePassword: (data: UpdatePasswordDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me/password`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateNewsletterAccepted
     * @request PATCH:/v1/user/me/newsletter/update
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateNewsletterAccepted: (data: UpdateNewsletterDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/newsletter/update`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateLanguage
     * @request PATCH:/v1/user/me/language
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateLanguage: (data: UpdateUserLanguageDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/language`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateLabName
     * @request PATCH:/v1/user/me/lab-name
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateLabName: (data: UpdateUserLabNameDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/lab-name`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateLabLogo
     * @request PATCH:/v1/user/me/lab-logo
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateLabLogo: (data: UpdateUserLabLogoDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/lab-logo`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateProfileInfo
     * @request PATCH:/v1/user/me/info
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateProfileInfo: (data: UpdateProfileInfoDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/info`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateInfos
     * @request PATCH:/v1/user/me/extra
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateInfos: (data: UpdateExtraDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/extra`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateStrateegiaUsage
     * @request PATCH:/v1/user/me/extra/strateegiausage
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateStrateegiaUsage: (data: UpdateStrateegiaUsageDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/extra/strateegiausage`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateDiscover
     * @request PATCH:/v1/user/me/extra/discover
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDiscover: (data: UpdateDiscoverDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/extra/discover`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateActing
     * @request PATCH:/v1/user/me/extra/acting
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateActing: (data: UpdateActingDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/extra/acting`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name UpdateEmail
     * @request PATCH:/v1/user/me/email
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateEmail: (data: UpdateUserEmailDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me/email`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name UpdateForceTwoFactorForLabMembers
     * @request PATCH:/v1/lab/me/two-factor-enforcement
     * @secure
     * @response `200` `LabDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateForceTwoFactorForLabMembers: (data: UpdateForceTwoFactorDTO, params: RequestParams = {}) =>
      this.request<LabDTO, void>({
        path: `/v1/lab/me/two-factor-enforcement`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name UpdateLabSubdomain
     * @request PATCH:/v1/lab/me/custom-subdomain
     * @secure
     * @response `200` `LabDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateLabSubdomain: (data: UpdateLabSubdomainDTO, params: RequestParams = {}) =>
      this.request<LabDTO, void>({
        path: `/v1/lab/me/custom-subdomain`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name Resume
     * @request PATCH:/v1/credit-recurrences/{id}/resume
     * @secure
     * @response `200` `CreditRecurrenceResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    resume: (id: string, params: RequestParams = {}) =>
      this.request<CreditRecurrenceResponseDTO, void>({
        path: `/v1/credit-recurrences/${id}/resume`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name Pause
     * @request PATCH:/v1/credit-recurrences/{id}/pause
     * @secure
     * @response `200` `CreditRecurrenceResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    pause: (id: string, params: RequestParams = {}) =>
      this.request<CreditRecurrenceResponseDTO, void>({
        path: `/v1/credit-recurrences/${id}/pause`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetAllByNameOrUsernameOrEmail
     * @request GET:/v1/user
     * @secure
     * @response `200` `PageUserSummaryResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllByNameOrUsernameOrEmail: (
      query?: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        "ignore-ids"?: string[];
        journeyId?: string;
        /** @default "" */
        email?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageUserSummaryResponseDTO, void>({
        path: `/v1/user`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetById
     * @request GET:/v1/user/{id}
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById: (id: string, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name GetFollowingByUser
     * @request GET:/v1/user/{id}/network/following
     * @secure
     * @response `200` `PageNetworkOtherUserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getFollowingByUser: (
      id: string,
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNetworkOtherUserResponseDTO, void>({
        path: `/v1/user/${id}/network/following`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name GetFollowersByUser
     * @request GET:/v1/user/{id}/network/followers
     * @secure
     * @response `200` `PageNetworkOtherUserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getFollowersByUser: (
      id: string,
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNetworkOtherUserResponseDTO, void>({
        path: `/v1/user/${id}/network/followers`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetUsersByExtra
     * @request GET:/v1/user/users/get-by-extra
     * @secure
     * @response `200` `PageUserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUsersByExtra: (
      query: {
        strateegiaUsage?: string;
        acting?: string;
        discoverStrateegia?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageUserResponseDTO, void>({
        path: `/v1/user/users/get-by-extra`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetUserByEmailOrUserName
     * @request GET:/v1/user/users/find-by-email-or-username
     * @secure
     * @response `200` `(UserSummaryInfoResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUserByEmailOrUserName: (
      query?: {
        q?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserSummaryInfoResponseDTO[], void>({
        path: `/v1/user/users/find-by-email-or-username`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name GetPublicProfile
     * @request GET:/v1/user/network/profile/{username}
     * @secure
     * @response `200` `PublicProfileVO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getPublicProfile: (username: string, params: RequestParams = {}) =>
      this.request<PublicProfileVO, void>({
        path: `/v1/user/network/profile/${username}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags support-role-controller
     * @name GetMySupportRoles
     * @request GET:/v1/user/me/support-roles
     * @secure
     * @response `200` `(UserSupportRoleResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMySupportRoles: (params: RequestParams = {}) =>
      this.request<UserSupportRoleResponseDTO[], void>({
        path: `/v1/user/me/support-roles`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name GetAllAccountsSharingParticipation
     * @request GET:/v1/user/me/sharing/participation
     * @secure
     * @response `200` `(AccountOwnerParticipationResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllAccountsSharingParticipation: (params: RequestParams = {}) =>
      this.request<AccountOwnerParticipationResponseDTO[], void>({
        path: `/v1/user/me/sharing/participation`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name GetAccountSharingParticipationInfo
     * @request GET:/v1/user/me/sharing/participation/{accountOwnerUserId}
     * @secure
     * @response `200` `AccountOwnerParticipationResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAccountSharingParticipationInfo: (accountOwnerUserId: string, params: RequestParams = {}) =>
      this.request<AccountOwnerParticipationResponseDTO, void>({
        path: `/v1/user/me/sharing/participation/${accountOwnerUserId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name GetMyFollowing
     * @request GET:/v1/user/me/network/following
     * @secure
     * @response `200` `PageNetworkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyFollowing: (
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNetworkResponseDTO, void>({
        path: `/v1/user/me/network/following`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name GetMyFollowers
     * @request GET:/v1/user/me/network/followers
     * @secure
     * @response `200` `PageNetworkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyFollowers: (
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNetworkResponseDTO, void>({
        path: `/v1/user/me/network/followers`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags feed-controller
     * @name GetMyFeed
     * @request GET:/v1/user/me/feed
     * @secure
     * @response `200` `PageFeedItemResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyFeed: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageFeedItemResponseDTO, void>({
        path: `/v1/user/me/feed`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetUserCredits
     * @request GET:/v1/user/me/credits
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUserCredits: (params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
        path: `/v1/user/me/credits`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-controller
     * @name GetCreditsUsage
     * @request GET:/v1/user/me/credits/usage
     * @secure
     * @response `200` `PageCreditUsageDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCreditsUsage: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCreditUsageDTO, void>({
        path: `/v1/user/me/credits/usage`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags two-factor-controller
     * @name Status
     * @request GET:/v1/user/2fa/status
     * @secure
     * @response `200` `TwoFactorStatusResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    status: (params: RequestParams = {}) =>
      this.request<TwoFactorStatusResponseDTO, void>({
        path: `/v1/user/2fa/status`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags plan-controller
     * @name GetAllPlans
     * @request GET:/v1/plan
     * @secure
     * @response `200` `(PlanResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllPlans: (params: RequestParams = {}) =>
      this.request<PlanResponseDTO[], void>({
        path: `/v1/plan`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags plan-controller
     * @name GetDefaultPlan
     * @request GET:/v1/plan/default-plan/internal
     * @secure
     * @response `200` `PlanResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDefaultPlan: (params: RequestParams = {}) =>
      this.request<PlanResponseDTO, void>({
        path: `/v1/plan/default-plan/internal`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name GetInteractionNews
     * @request GET:/v1/news/{newsId}/interactions
     * @secure
     * @response `200` `NewsInteractionSummaryResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getInteractionNews: (newsId: string, params: RequestParams = {}) =>
      this.request<NewsInteractionSummaryResponseDTO, void>({
        path: `/v1/news/${newsId}/interactions`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name GetNewsByActing
     * @request GET:/v1/news/me
     * @secure
     * @response `200` `PageNewsResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getNewsByActing: (
      query: {
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNewsResponseDTO, void>({
        path: `/v1/news/me`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags user-news-controller
     * @name GetNewsByActing1
     * @request GET:/v1/news/me/{labId}
     * @secure
     * @response `200` `PageNewsResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getNewsByActing1: (
      labId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageNewsResponseDTO, void>({
        path: `/v1/news/me/${labId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetTeamInLab
     * @request GET:/v1/lab/{id}/team
     * @secure
     * @response `200` `MyTeamLabDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getTeamInLab: (id: string, params: RequestParams = {}) =>
      this.request<MyTeamLabDTO, void>({
        path: `/v1/lab/${id}/team`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetAllSubdomains
     * @request GET:/v1/lab/subdomains
     * @secure
     * @response `200` `(LabDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllSubdomains: (params: RequestParams = {}) =>
      this.request<LabDTO[], void>({
        path: `/v1/lab/subdomains`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetSharingsInMyLab
     * @request GET:/v1/lab/sharings
     * @secure
     * @response `200` `PageAccountShareMember` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getSharingsInMyLab: (
      query: {
        query?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageAccountShareMember, void>({
        path: `/v1/lab/sharings`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetMyTeamInMyLab
     * @request GET:/v1/lab/me/team
     * @secure
     * @response `200` `MyTeamLabDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyTeamInMyLab: (
      query?: {
        subdomain?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<MyTeamLabDTO, void>({
        path: `/v1/lab/me/team`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credit-recurrence-controller
     * @name ListMembers
     * @request GET:/v1/credit-recurrences/{id}/members
     * @secure
     * @response `200` `PageRecurrenceMemberDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listMembers: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageRecurrenceMemberDTO, void>({
        path: `/v1/credit-recurrences/${id}/members`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name GetPublicProviders
     * @request GET:/v1/auth/provider/public
     * @secure
     * @response `200` `(Simple)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getPublicProviders: (params: RequestParams = {}) =>
      this.request<Simple[], void>({
        path: `/v1/auth/provider/public`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-provider-controller
     * @name GetProviderByDomain
     * @request GET:/v1/auth/provider/by-domain
     * @secure
     * @response `200` `Simple` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProviderByDomain: (
      query: {
        domain: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Simple, void>({
        path: `/v1/auth/provider/by-domain`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags auth-controller
     * @name ExchangeProviderAuthorizationCode
     * @request GET:/v1/auth/code
     * @secure
     * @response `200` `AuthProviderTokenExchangeDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    exchangeProviderAuthorizationCode: (
      query: {
        providerId: string;
        code: string;
        redirectUri: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AuthProviderTokenExchangeDTO, void>({
        path: `/v1/auth/code`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name RemoveMemberFromSharingAccount
     * @request DELETE:/v1/user/me/sharing/{userId}
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeMemberFromSharingAccount: (
      userId: string,
      query?: {
        removeFromProjects?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/user/me/sharing/${userId}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-sharing-controller
     * @name LeaveAccountSharingParticipation
     * @request DELETE:/v1/user/me/sharing/participation/{accountSharingUserId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    leaveAccountSharingParticipation: (
      accountSharingUserId: string,
      query?: {
        leaveProjects?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/user/me/sharing/participation/${accountSharingUserId}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name Unfollow
     * @request DELETE:/v1/user/me/network/{id}/unfollow
     * @secure
     * @response `200` `NetworkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unfollow: (id: string, params: RequestParams = {}) =>
      this.request<NetworkResponseDTO, void>({
        path: `/v1/user/me/network/${id}/unfollow`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags network-controller
     * @name RemoveFollower
     * @request DELETE:/v1/user/me/network/{id}/remove
     * @secure
     * @response `200` `NetworkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeFollower: (id: string, params: RequestParams = {}) =>
      this.request<NetworkResponseDTO, void>({
        path: `/v1/user/me/network/${id}/remove`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags credential-controller
     * @name Delete
     * @request DELETE:/v1/user/me/credential/{id}
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    delete: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/user/me/credential/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
