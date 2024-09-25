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
  hash: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  password: string;
}

export interface RequestHashPasswordRecoveryDTO {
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
  email: string;
  phone?: string;
  company?: string;
}

export interface AccountShareMember {
  id: string;
  name: string;
  email: string;
  username: string;
  avatarUrl?: string;
  keepOnDowngrade: boolean;
}

export interface Extra {
  strateegiaUsage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discoverStrateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface NetworkInfo {
  /** @format int64 */
  followingCount: number;
  /** @format int64 */
  followersCount: number;
}

export interface PlanResponseDTO {
  /** @format int32 */
  projectLimit?: number;
  /** @format int32 */
  sharingLimit?: number;
  type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  /** @format date-time */
  finalDate?: string;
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
  avatarUrl?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  roles: ("ADMIN" | "MENTOR" | "INVESTOR")[];
  phone?: string;
  company?: string;
  language: "PT_BR" | "EN_US" | "ES_ES";
  plan: PlanResponseDTO;
  sharings: AccountShareMember[];
  /** @format int32 */
  myProjectLimit?: number;
  removeSharingsFromProjects: boolean;
  labName?: string;
  termAccepted: boolean;
  labLogo?: string;
  labCustomSubdomain?: string;
  newslatterAccepted: boolean;
  extra?: Extra;
  networkInfo: NetworkInfo;
  socialMedia: SocialMedia;
  /** @format int32 */
  credits: number;
}

export interface KeepUsersOnDowngradeDTO {
  userIds: string[];
  removeFromProjects: boolean;
}

export interface UpdateEmailNotificationDTO {
  receiveNoticePoint: boolean;
  receiveConvergencePoint: boolean;
  receiveCheckpoint: boolean;
  receiveInviteProjectParticipation: boolean;
}

export interface EmailNotificationDTO {
  receiveNoticePoint: boolean;
  receiveConvergencePoint: boolean;
  receiveCheckpoint: boolean;
  receiveInviteProjectParticipation: boolean;
}

export interface UpdateNewsDTO {
  text: string;
  buttonText: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learnUrl: string;
  newsColor: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journeyIds?: string[];
  externalLink: boolean;
}

export interface NewsResponseDTO {
  id?: string;
  text: string;
  buttonText: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learnUrl: string;
  newsColor: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journeyIds?: string[];
  externalLink: boolean;
}

export interface AuthProviderDTO {
  id?: string;
  name: string;
  logoUrl: string;
  authorizationEndpoint: string;
  tokenEndpoint: string;
  userinfoEndpoint: string;
  scope: string[];
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  domainList: string[];
  hasIdToken: boolean;
  userinfoFieldConfiguration?: UserinfoFieldConfiguration;
  type?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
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
  email: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  password: string;
  termAccepted: boolean;
  newsletterAccepted: boolean;
  language: "PT_BR" | "EN_US" | "ES_ES";
  strateegiaUsage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discoverStrateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
  auxId?: string;
}

export interface CreateProviderUserDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  email: string;
  termAccepted: boolean;
  newsletterAccepted: boolean;
  language: "PT_BR" | "EN_US" | "ES_ES";
  strateegiaUsage?: "WORK" | "PERSONAL" | "EDUCATION";
  acting?: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discoverStrateegia?: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
  providerId: string;
  externalId: string;
  accessToken: string;
}

export interface RequestPasswordRecoveryDTO {
  email: string;
}

export interface ShareAccountWithUsersDTO {
  userIds: string[];
}

export interface NetworkResponseDTO {
  user: Profile;
  isMutualFollow: boolean;
  mutualFollow?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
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
  apiKey: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
}

export interface TransferCoinToUsersRequestDTO {
  /** @uniqueItems true */
  receiverIds: string[];
  /** @format int32 */
  coinAmount: number;
}

export interface TransferCoinToProjectRequestDTO {
  projectId: string;
  /** @format int32 */
  coinAmount: number;
}

export interface DebitCoinsRequestDTO {
  /** @format int32 */
  coinsAmount: number;
}

export interface GrantBonusTransactionRequestDTO {
  userId: string;
  /** @format int32 */
  coinAmount: number;
}

export interface GrantBonusByProjectTransactionRequestDTO {
  projectId: string;
  /** @format int32 */
  coinAmount: number;
  giveToNew: boolean;
}

export interface GrantBonusForEmailTransactionRequestDTO {
  /** @uniqueItems true */
  emails: string[];
  /** @format int32 */
  coinAmount: number;
}

export interface CreateNewsDTO {
  text: string;
  buttonText: string;
  acting?: ("BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT")[];
  learnUrl: string;
  newsColor: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  language: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journeyIds?: string[];
  externalLink: boolean;
}

export interface NewsInteractionResponseDTO {
  id?: string;
  newsId: string;
  userId: string;
  /** @format date-time */
  timestamp: string;
}

export interface DecodedExternalTokenResponseDTO {
  sub: string;
  name?: string;
  email: string;
  journeyId: string;
  registered: boolean;
  enrollment: boolean;
}

export interface SignInDTO {
  keepConnected: boolean;
}

export interface JWTResponseDTO {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenDTO {
  refreshToken: string;
}

export interface UpdateLabSubdomainDTO {
  customSubdomain?: string;
}

export interface LabDTO {
  labName?: string;
  labLogo?: string;
  labSubdomain?: string;
}

export interface UpdatePlanTypeDTO {
  emails: string[];
  planType: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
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
  termAccepted: boolean;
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
  currentPassword: string;
  /**
   * @minLength 8
   * @maxLength 2147483647
   */
  newPassword: string;
}

export interface UpdateUserLanguageDTO {
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface UpdateUserLabNameDTO {
  /**
   * @minLength 0
   * @maxLength 20
   */
  labName?: string;
}

export interface UpdateUserLabLogoDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  labLogo?: string;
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
  strateegiaUsage: "WORK" | "PERSONAL" | "EDUCATION";
  acting: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
  discoverStrateegia: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface UpdateStrateegiaUsageDTO {
  strateegiaUsage: "WORK" | "PERSONAL" | "EDUCATION";
}

export interface UpdateDiscoverDTO {
  discoverStrateegia: "TOLD_ME" | "JOB" | "FACULTY" | "GOOGLE" | "LINKEDIN" | "YOUTUBE" | "TWITTER" | "OTHER";
}

export interface UpdateActingDTO {
  acting: "BUSINESS_OWNER" | "PRINCIPAL" | "TEAM_LEADER" | "TEAM_MEMBER" | "FREELANCER" | "TEACHER" | "STUDENT";
}

export interface UpdateUserEmailDTO {
  email: string;
}

export interface UpdateUserAvatarDTO {
  /**
   * @minLength 0
   * @maxLength 120
   */
  avatarUrl?: string;
}

export interface PageUserSummaryResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: UserSummaryResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageableObject {
  /** @format int64 */
  offset?: number;
  sort?: SortObject;
  /** @format int32 */
  pageNumber?: number;
  /** @format int32 */
  pageSize?: number;
  paged?: boolean;
  unpaged?: boolean;
}

export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface UserSummaryResponseDTO {
  id: string;
  name: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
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
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: NetworkOtherUserResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageUserResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: UserResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface Plan {
  /** @format int32 */
  projectLimit?: number;
  /** @format int32 */
  sharingLimit?: number;
  type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  id?: string;
  /** @format date-time */
  finalDate?: string;
  /** @format date-time */
  updatedAt?: string;
  isSharingEnabled: boolean;
}

export interface UserSummaryInfoResponseDTO {
  name?: string;
  email?: string;
  labName?: string;
  plan: Plan;
  /** @format int32 */
  credits: number;
}

export interface PublicProfileVO {
  user: Profile;
  socialMedia: SocialMedia;
  hasPublicProjects: boolean;
  hasPublicKits: boolean;
  hasPublicTemplates: boolean;
  following: boolean;
  followsMe: boolean;
  /** @format int64 */
  followersCount: number;
  /** @format int64 */
  followingCount: number;
}

export interface AccountParticipationResponseDTO {
  id: string;
  name: string;
  username: string;
  labName?: string;
  email: string;
  planType: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  bio?: string;
  avatarUrl?: string;
  labLogo?: string;
}

export interface PageNetworkResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: NetworkResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface CreditUsageDTO {
  description: string;
  /** @format double */
  price: number;
  /** @format int32 */
  creditAmount: number;
  /** @format int32 */
  creditBalance: number;
  type: string;
  via?: string;
  /** @format date-time */
  createdAt: string;
}

export interface PageCreditUsageDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: CreditUsageDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageCredentialResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: CredentialResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface CoinTransactionVO {
  id: string;
  /** @format int32 */
  coinAmount: number;
  /** @format double */
  coinValue?: number;
  /** @format int32 */
  coinBalance: number;
  /** @format date-time */
  timestamp: string;
  description: string;
}

export interface PageCoinTransactionVO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: CoinTransactionVO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
}

export interface PageNewsResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: NewsResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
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
  avatarUrl?: string;
  /** @format int64 */
  journeyCount: number;
}

export interface Simple {
  id: string;
  name: string;
  logoUrl: string;
  authorizationEndpoint: string;
  scope: string[];
  clientId: string;
  redirectUri: string;
}

export interface AuthProviderTokenExchangeDTO {
  registered: boolean;
  name?: string;
  email?: string;
  accessToken?: string;
  refreshToken?: string;
  /** @format int64 */
  expiresIn?: number;
  externalId?: string;
}

export namespace V1 {
  /**
   * No description
   * @tags user-role-controller
   * @name UpdatePermission
   * @request PUT:/v1/user/{id}/permission
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags user-news-controller
   * @name UpdateNewsByActing
   * @request PUT:/v1/news/{newsId}
   * @secure
   * @response `200` `NewsResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags auth-provider-controller
   * @name UpdateAuthProvider
   * @request PUT:/v1/auth/provider/{id}
   * @secure
   * @response `202` `AuthProviderDTO` Accepted
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags coin-transaction-controller
   * @name TransferCoins
   * @request POST:/v1/transactions/transfers/users
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace TransferCoins {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TransferCoinToUsersRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coin-transaction-controller
   * @name TransferCoinsByProject
   * @request POST:/v1/transactions/transfers/project
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace TransferCoinsByProject {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = TransferCoinToProjectRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coin-transaction-controller
   * @name DebitCoins
   * @request POST:/v1/transactions/debit
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DebitCoins {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = DebitCoinsRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coin-transaction-controller
   * @name GrantBonus
   * @request POST:/v1/transactions/bonus
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace GrantBonus {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GrantBonusTransactionRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coin-transaction-controller
   * @name GrantBonusForProject
   * @request POST:/v1/transactions/bonus/project
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace GrantBonusForProject {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GrantBonusByProjectTransactionRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coin-transaction-controller
   * @name GrantBonusForEmail
   * @request POST:/v1/transactions/bonus/email
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace GrantBonusForEmail {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GrantBonusForEmailTransactionRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags user-news-controller
   * @name GetNewsByJourneyIds1
   * @request GET:/v1/news
   * @secure
   * @response `200` `PageNewsResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetNewsByJourneyIds1 {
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags auth-controller
   * @name ValidateExternalToken
   * @request POST:/v1/auth/validate-external-token
   * @secure
   * @response `200` `DecodedExternalTokenResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `200` `JWTResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace SignIn {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SignInDTO;
    export type RequestHeaders = {};
    export type ResponseBody = JWTResponseDTO;
  }

  /**
   * No description
   * @tags auth-controller
   * @name RefreshToken
   * @request POST:/v1/auth/refresh
   * @secure
   * @response `200` `JWTResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags user-controller
   * @name UpdateUserLabSubdomain
   * @request PATCH:/v1/user/{userId}/lab/custom-subdomain
   * @secure
   * @response `200` `LabDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @name UpdateLanguage
   * @request PATCH:/v1/user/me/language
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `200` `UserResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateEmail {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdateUserEmailDTO;
    export type RequestHeaders = {};
    export type ResponseBody = UserResponseDTO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name UpdateLabSubdomain
   * @request PATCH:/v1/lab/me/custom-subdomain
   * @secure
   * @response `200` `LabDTO` OK
   * @response `409` `void` Conflict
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
   * @tags user-controller
   * @name GetAllByNameOrUsername
   * @request GET:/v1/user
   * @secure
   * @response `200` `PageUserSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllByNameOrUsername {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "" */
      name?: string;
      /** @default "" */
      username?: string;
      "ignore-ids"?: string[];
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags account-sharing-controller
   * @name GetAllAccountsSharingParticipation
   * @request GET:/v1/user/me/sharing/participation
   * @secure
   * @response `200` `(AccountParticipationResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllAccountsSharingParticipation {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountParticipationResponseDTO[];
  }

  /**
   * No description
   * @tags account-sharing-controller
   * @name GetAccountSharingParticipationInfo
   * @request GET:/v1/user/me/sharing/participation/{accountOwnerUserId}
   * @secure
   * @response `200` `AccountParticipationResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAccountSharingParticipationInfo {
    export type RequestParams = {
      accountOwnerUserId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountParticipationResponseDTO;
  }

  /**
   * No description
   * @tags network-controller
   * @name GetMyFollowing
   * @request GET:/v1/user/me/network/following
   * @secure
   * @response `200` `PageNetworkResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags user-controller
   * @name GetUserCredits
   * @request GET:/v1/user/me/credits
   * @secure
   * @response `200` `UserResponseDTO` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @tags coin-transaction-controller
   * @name ListTransactions
   * @request GET:/v1/transactions
   * @secure
   * @response `200` `PageCoinTransactionVO` OK
   * @response `409` `void` Conflict
   */
  export namespace ListTransactions {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCoinTransactionVO;
  }

  /**
   * No description
   * @tags plan-controller
   * @name GetAllPlans
   * @request GET:/v1/plan
   * @secure
   * @response `200` `(PlanResponseDTO)[]` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
   */
  export namespace GetNewsByActing {
    export type RequestParams = {};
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @name GetMyTeamInMyLab
   * @request GET:/v1/lab/me/team
   * @secure
   * @response `200` `MyTeamLabDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetMyTeamInMyLab {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MyTeamLabDTO;
  }

  /**
   * No description
   * @tags auth-provider-controller
   * @name GetPublicProviders
   * @request GET:/v1/auth/provider/public
   * @secure
   * @response `200` `(Simple)[]` OK
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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
   * @response `409` `void` Conflict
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

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<FullRequestParams, "body" | "method" | "query" | "path">;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (securityData: SecurityDataType | null) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown> extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = "https://api.strateegia.digital/users";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) => fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter((key) => "undefined" !== typeof query[key]);
    return keys
      .map((key) => (Array.isArray(query[key]) ? this.addArrayQueryParam(query, key) : this.addQueryParam(query, key)))
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    [ContentType.Json]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string") ? JSON.stringify(input) : input,
    [ContentType.Text]: (input: any) => (input !== null && typeof input !== "string" ? JSON.stringify(input) : input),
    [ContentType.FormData]: (input: any) =>
      Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData()),
    [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(params1: RequestParams, params2?: RequestParams): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (cancelToken: CancelToken): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<HttpResponse<T, E>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;

    return this.customFetch(`${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`, {
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type && type !== ContentType.FormData ? { "Content-Type": type } : {}),
      },
      signal: (cancelToken ? this.createAbortSignal(cancelToken) : requestParams.signal) || null,
      body: typeof body === "undefined" || body === null ? null : payloadFormatter(body),
    }).then(async (response) => {
      const r = response.clone() as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const data = !responseFormat
        ? r
        : await response[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data;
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
export class Users<SecurityDataType extends unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  v1 = {
    /**
     * No description
     *
     * @tags user-role-controller
     * @name UpdatePermission
     * @request PUT:/v1/user/{id}/permission
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    updatePermission: (id: string, data: UserRoleDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    removePermission: (id: string, data: UserRoleDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    passwordRecoverySetPassword: (data: UpdatePasswordRecoveryDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    passwordRecoverySetHash: (data: RequestHashPasswordRecoveryDTO, params: RequestParams = {}) =>
      this.http.request<PasswordRecoveryHashResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getUserById: (params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    update: (data: UpdateUserInfoDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    deleteUser: (params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    keepMembersOnDowngrade: (data: KeepUsersOnDowngradeDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getEmailNotification: (params: RequestParams = {}) =>
      this.http.request<EmailNotificationDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateEmailNotification: (data: UpdateEmailNotificationDTO, params: RequestParams = {}) =>
      this.http.request<EmailNotificationDTO, void>({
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
     * @tags user-news-controller
     * @name UpdateNewsByActing
     * @request PUT:/v1/news/{newsId}
     * @secure
     * @response `200` `NewsResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateNewsByActing: (newsId: string, data: UpdateNewsDTO, params: RequestParams = {}) =>
      this.http.request<NewsResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    deleteNewsByActing: (newsId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/news/${newsId}`,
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
     * @response `409` `void` Conflict
     */
    updateAuthProvider: (id: string, data: AuthProviderDTO, params: RequestParams = {}) =>
      this.http.request<AuthProviderDTO, void>({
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
     * @response `409` `void` Conflict
     */
    deleteAuthProvider: (id: string, params: RequestParams = {}) =>
      this.http.request<AuthProviderDTO, void>({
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
     * @response `409` `void` Conflict
     */
    save: (data: CreateUserDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    providerSave: (data: CreateProviderUserDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    passwordRecovery: (data: RequestPasswordRecoveryDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    shareAccountWithUsers: (data: ShareAccountWithUsersDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    follow: (id: string, params: RequestParams = {}) =>
      this.http.request<NetworkResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    feedback: (data: FeedbackScoreDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    getCredentialByUserId: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCredentialResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    save1: (data: CreateCredentialDTO, params: RequestParams = {}) =>
      this.http.request<CredentialResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateAvatar: (
      data: {
        /** @format binary */
        avatar: File;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    deleteAvatar: (params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    updateAvatar1: (data: UpdateUserAvatarDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @tags coin-transaction-controller
     * @name TransferCoins
     * @request POST:/v1/transactions/transfers/users
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    transferCoins: (data: TransferCoinToUsersRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/transfers/users`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name TransferCoinsByProject
     * @request POST:/v1/transactions/transfers/project
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    transferCoinsByProject: (data: TransferCoinToProjectRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/transfers/project`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name DebitCoins
     * @request POST:/v1/transactions/debit
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    debitCoins: (data: DebitCoinsRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/debit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name GrantBonus
     * @request POST:/v1/transactions/bonus
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    grantBonus: (data: GrantBonusTransactionRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/bonus`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name GrantBonusForProject
     * @request POST:/v1/transactions/bonus/project
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    grantBonusForProject: (data: GrantBonusByProjectTransactionRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/bonus/project`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name GrantBonusForEmail
     * @request POST:/v1/transactions/bonus/email
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    grantBonusForEmail: (data: GrantBonusForEmailTransactionRequestDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/transactions/bonus/email`,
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
     * @name GetNewsByJourneyIds1
     * @request GET:/v1/news
     * @secure
     * @response `200` `PageNewsResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getNewsByJourneyIds1: (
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
      this.http.request<PageNewsResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    createNewsActing: (data: CreateNewsDTO, params: RequestParams = {}) =>
      this.http.request<NewsResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    addNewsInteraction: (newsId: string, params: RequestParams = {}) =>
      this.http.request<NewsInteractionResponseDTO, void>({
        path: `/v1/news/${newsId}/interaction`,
        method: "POST",
        secure: true,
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
     * @response `409` `void` Conflict
     */
    validateExternalToken: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<DecodedExternalTokenResponseDTO, void>({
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
     * @response `200` `JWTResponseDTO` OK
     * @response `409` `void` Conflict
     */
    signIn: (data: SignInDTO, params: RequestParams = {}) =>
      this.http.request<JWTResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    refreshToken: (data: RefreshTokenDTO, params: RequestParams = {}) =>
      this.http.request<JWTResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    list: (params: RequestParams = {}) =>
      this.http.request<AuthProviderDTO[], void>({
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
     * @response `409` `void` Conflict
     */
    create: (data: AuthProviderDTO, params: RequestParams = {}) =>
      this.http.request<AuthProviderDTO, void>({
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
     * @response `409` `void` Conflict
     */
    logOut: (params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    api: (params: RequestParams = {}) =>
      this.http.request<JWTResponseDTO, void>({
        path: `/v1/auth/api`,
        method: "POST",
        secure: true,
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
     * @response `409` `void` Conflict
     */
    updateUserLabSubdomain: (userId: string, data: UpdateLabSubdomainDTO, params: RequestParams = {}) =>
      this.http.request<LabDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateUsersPlanType: (data: UpdatePlanTypeDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    updateUsername: (data: UpdateUsernameDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateTerm: (data: UpdateUserTermDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateSocialMedia: (data: UpdateSocialMediaDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updatePassword: (data: UpdatePasswordDTO, params: RequestParams = {}) =>
      this.http.request<void, void>({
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
     * @name UpdateLanguage
     * @request PATCH:/v1/user/me/language
     * @secure
     * @response `200` `UserResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateLanguage: (data: UpdateUserLanguageDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateLabName: (data: UpdateUserLabNameDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateLabLogo: (data: UpdateUserLabLogoDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateProfileInfo: (data: UpdateProfileInfoDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateInfos: (data: UpdateExtraDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateStrateegiaUsage: (data: UpdateStrateegiaUsageDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateDiscover: (data: UpdateDiscoverDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    updateActing: (data: UpdateActingDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `200` `UserResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateEmail: (data: UpdateUserEmailDTO, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @name UpdateLabSubdomain
     * @request PATCH:/v1/lab/me/custom-subdomain
     * @secure
     * @response `200` `LabDTO` OK
     * @response `409` `void` Conflict
     */
    updateLabSubdomain: (data: UpdateLabSubdomainDTO, params: RequestParams = {}) =>
      this.http.request<LabDTO, void>({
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
     * @tags user-controller
     * @name GetAllByNameOrUsername
     * @request GET:/v1/user
     * @secure
     * @response `200` `PageUserSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllByNameOrUsername: (
      query?: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        "ignore-ids"?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageUserSummaryResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getById: (id: string, params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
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
      this.http.request<PageNetworkOtherUserResponseDTO, void>({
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
     * @response `409` `void` Conflict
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
      this.http.request<PageNetworkOtherUserResponseDTO, void>({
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
     * @response `409` `void` Conflict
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
      this.http.request<PageUserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getUserByEmailOrUserName: (
      query?: {
        q?: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<UserSummaryInfoResponseDTO[], void>({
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
     * @response `409` `void` Conflict
     */
    getPublicProfile: (username: string, params: RequestParams = {}) =>
      this.http.request<PublicProfileVO, void>({
        path: `/v1/user/network/profile/${username}`,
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
     * @response `200` `(AccountParticipationResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getAllAccountsSharingParticipation: (params: RequestParams = {}) =>
      this.http.request<AccountParticipationResponseDTO[], void>({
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
     * @response `200` `AccountParticipationResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAccountSharingParticipationInfo: (accountOwnerUserId: string, params: RequestParams = {}) =>
      this.http.request<AccountParticipationResponseDTO, void>({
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
     * @response `409` `void` Conflict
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
      this.http.request<PageNetworkResponseDTO, void>({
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
     * @response `409` `void` Conflict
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
      this.http.request<PageNetworkResponseDTO, void>({
        path: `/v1/user/me/network/followers`,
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
     * @response `409` `void` Conflict
     */
    getUserCredits: (params: RequestParams = {}) =>
      this.http.request<UserResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getCreditsUsage: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCreditUsageDTO, void>({
        path: `/v1/user/me/credits/usage`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags coin-transaction-controller
     * @name ListTransactions
     * @request GET:/v1/transactions
     * @secure
     * @response `200` `PageCoinTransactionVO` OK
     * @response `409` `void` Conflict
     */
    listTransactions: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCoinTransactionVO, void>({
        path: `/v1/transactions`,
        method: "GET",
        query: query,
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
     * @response `409` `void` Conflict
     */
    getAllPlans: (params: RequestParams = {}) =>
      this.http.request<PlanResponseDTO[], void>({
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
     * @response `409` `void` Conflict
     */
    getDefaultPlan: (params: RequestParams = {}) =>
      this.http.request<PlanResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getInteractionNews: (newsId: string, params: RequestParams = {}) =>
      this.http.request<NewsInteractionSummaryResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getNewsByActing: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageNewsResponseDTO, void>({
        path: `/v1/news/me`,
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
     * @response `409` `void` Conflict
     */
    getTeamInLab: (id: string, params: RequestParams = {}) =>
      this.http.request<MyTeamLabDTO, void>({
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
     * @response `409` `void` Conflict
     */
    getAllSubdomains: (params: RequestParams = {}) =>
      this.http.request<LabDTO[], void>({
        path: `/v1/lab/subdomains`,
        method: "GET",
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
     * @response `409` `void` Conflict
     */
    getMyTeamInMyLab: (params: RequestParams = {}) =>
      this.http.request<MyTeamLabDTO, void>({
        path: `/v1/lab/me/team`,
        method: "GET",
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
     * @response `409` `void` Conflict
     */
    getPublicProviders: (params: RequestParams = {}) =>
      this.http.request<Simple[], void>({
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
     * @response `409` `void` Conflict
     */
    getProviderByDomain: (
      query: {
        domain: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<Simple, void>({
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
     * @response `409` `void` Conflict
     */
    exchangeProviderAuthorizationCode: (
      query: {
        providerId: string;
        code: string;
        redirectUri: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AuthProviderTokenExchangeDTO, void>({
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
     * @response `409` `void` Conflict
     */
    removeMemberFromSharingAccount: (
      userId: string,
      query?: {
        removeFromProjects?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    leaveAccountSharingParticipation: (
      accountSharingUserId: string,
      query?: {
        leaveProjects?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<void, void>({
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
     * @response `409` `void` Conflict
     */
    unfollow: (id: string, params: RequestParams = {}) =>
      this.http.request<NetworkResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    removeFollower: (id: string, params: RequestParams = {}) =>
      this.http.request<NetworkResponseDTO, void>({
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
     * @response `409` `void` Conflict
     */
    delete: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/user/me/credential/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
