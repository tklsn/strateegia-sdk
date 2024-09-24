import { HttpClient } from "../http/controller";
import { ApiConfig, ContentType, RequestParams } from "../http/types";
import {
  AccountParticipationResponseDTO,
  AuthProviderDTO,
  AuthProviderTokenExchangeDTO,
  CreateCredentialDTO,
  CreateNewsDTO,
  CreateProviderUserDTO,
  CreateUserDTO,
  CredentialResponseDTO,
  DebitCoinsRequestDTO,
  DecodedExternalTokenResponseDTO,
  EmailNotificationDTO,
  FeedbackScoreDTO,
  GrantBonusByProjectTransactionRequestDTO,
  GrantBonusForEmailTransactionRequestDTO,
  GrantBonusTransactionRequestDTO,
  JWTResponseDTO,
  KeepUsersOnDowngradeDTO,
  LabDTO,
  MyTeamLabDTO,
  NetworkResponseDTO,
  NewsInteractionResponseDTO,
  NewsInteractionSummaryResponseDTO,
  NewsResponseDTO,
  Pageable,
  PageCoinTransactionVO,
  PageCredentialResponseDTO,
  PageCreditUsageDTO,
  PageNetworkOtherUserResponseDTO,
  PageNetworkResponseDTO,
  PageNewsResponseDTO,
  PageUserResponseDTO,
  PageUserSummaryResponseDTO,
  PasswordRecoveryHashResponseDTO,
  PlanResponseDTO,
  PublicProfileVO,
  RefreshTokenDTO,
  RequestHashPasswordRecoveryDTO,
  RequestPasswordRecoveryDTO,
  ShareAccountWithUsersDTO,
  SignInDTO,
  Simple,
  TransferCoinToProjectRequestDTO,
  TransferCoinToUsersRequestDTO,
  UpdateActingDTO,
  UpdateDiscoverDTO,
  UpdateEmailNotificationDTO,
  UpdateExtraDTO,
  UpdateLabSubdomainDTO,
  UpdateNewsDTO,
  UpdatePasswordDTO,
  UpdatePasswordRecoveryDTO,
  UpdatePlanTypeDTO,
  UpdateProfileInfoDTO,
  UpdateSocialMediaDTO,
  UpdateStrateegiaUsageDTO,
  UpdateUserAvatarDTO,
  UpdateUserEmailDTO,
  UpdateUserInfoDTO,
  UpdateUserLabLogoDTO,
  UpdateUserLabNameDTO,
  UpdateUserLanguageDTO,
  UpdateUsernameDTO,
  UpdateUserTermDTO,
  UserResponseDTO,
  UserRoleDTO,
  UserSummaryInfoResponseDTO,
} from "./types";

/**
 * @title Strateegia Users - Api Documentation
 * @version 2.10.0
 * @license
 * @baseUrl https://api.strateegia.digital/users
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to users of the strateegia.digital platform
 */
export class Users<
  SecurityDataType extends unknown
> extends HttpClient<SecurityDataType> {
  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    super(apiConfig, "users");
  }

  v1 = {
    /**
     * No description
     *
     * @tags user-role-controller
     * @name UpdatePermission
     * @request PUT:/v1/user/{id}/permission
     * @secure
     */
    updatePermission: (
      id: string,
      data: UserRoleDTO,
      params: RequestParams = {}
    ) =>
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
     */
    removePermission: (
      id: string,
      data: UserRoleDTO,
      params: RequestParams = {}
    ) =>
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
     */
    passwordRecoverySetPassword: (
      data: UpdatePasswordRecoveryDTO,
      params: RequestParams = {}
    ) =>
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
     */
    passwordRecoverySetHash: (
      data: RequestHashPasswordRecoveryDTO,
      params: RequestParams = {}
    ) =>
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
     */
    keepMembersOnDowngrade: (
      data: KeepUsersOnDowngradeDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateEmailNotification: (
      data: UpdateEmailNotificationDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags user-news-controller
     * @name UpdateNewsByActing
     * @request PUT:/v1/news/{newsId}
     * @secure
     */
    updateNewsByActing: (
      newsId: string,
      data: UpdateNewsDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags auth-provider-controller
     * @name UpdateAuthProvider
     * @request PUT:/v1/auth/provider/{id}
     * @secure
     */
    updateAuthProvider: (
      id: string,
      data: AuthProviderDTO,
      params: RequestParams = {}
    ) =>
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
     */
    passwordRecovery: (
      data: RequestPasswordRecoveryDTO,
      params: RequestParams = {}
    ) =>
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
     */
    shareAccountWithUsers: (
      data: ShareAccountWithUsersDTO,
      params: RequestParams = {}
    ) =>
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
     */
    getCredentialByUserId: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    updateAvatar: (
      data: {
        /** @format binary */
        avatar: File;
      },
      params: RequestParams = {}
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
     * @tags coin-transaction-controller
     * @name TransferCoins
     * @request POST:/v1/transactions/transfers/users
     * @secure
     */
    transferCoins: (
      data: TransferCoinToUsersRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    transferCoinsByProject: (
      data: TransferCoinToProjectRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    debitCoins: (data: DebitCoinsRequestDTO, params: RequestParams = {}) =>
      this.request<void, void>({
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
     */
    grantBonus: (
      data: GrantBonusTransactionRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    grantBonusForProject: (
      data: GrantBonusByProjectTransactionRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    grantBonusForEmail: (
      data: GrantBonusForEmailTransactionRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
      params: RequestParams = {}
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
     * @tags auth-controller
     * @name ValidateExternalToken
     * @request POST:/v1/auth/validate-external-token
     * @secure
     */
    validateExternalToken: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {}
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
     */
    signIn: (data: SignInDTO, params: RequestParams = {}) =>
      this.request<JWTResponseDTO, void>({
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
     * @tags user-controller
     * @name UpdateUserLabSubdomain
     * @request PATCH:/v1/user/{userId}/lab/custom-subdomain
     * @secure
     */
    updateUserLabSubdomain: (
      userId: string,
      data: UpdateLabSubdomainDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateUsersPlanType: (
      data: UpdatePlanTypeDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateSocialMedia: (
      data: UpdateSocialMediaDTO,
      params: RequestParams = {}
    ) =>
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
     * @name UpdateLanguage
     * @request PATCH:/v1/user/me/language
     * @secure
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
     */
    updateProfileInfo: (
      data: UpdateProfileInfoDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateStrateegiaUsage: (
      data: UpdateStrateegiaUsageDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateEmail: (data: UpdateUserEmailDTO, params: RequestParams = {}) =>
      this.request<UserResponseDTO, void>({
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
     */
    updateLabSubdomain: (
      data: UpdateLabSubdomainDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags user-controller
     * @name GetAllByNameOrUsername
     * @request GET:/v1/user
     * @secure
     */
    getAllByNameOrUsername: (
      query?: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        "ignore-ids"?: string[];
      },
      params: RequestParams = {}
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
      params: RequestParams = {}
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
      params: RequestParams = {}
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
     */
    getUsersByExtra: (
      query: {
        strateegiaUsage?: string;
        acting?: string;
        discoverStrateegia?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getUserByEmailOrUserName: (
      query?: {
        q?: string;
      },
      params: RequestParams = {}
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
     * @tags account-sharing-controller
     * @name GetAllAccountsSharingParticipation
     * @request GET:/v1/user/me/sharing/participation
     * @secure
     */
    getAllAccountsSharingParticipation: (params: RequestParams = {}) =>
      this.request<AccountParticipationResponseDTO[], void>({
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
     */
    getAccountSharingParticipationInfo: (
      accountOwnerUserId: string,
      params: RequestParams = {}
    ) =>
      this.request<AccountParticipationResponseDTO, void>({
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
     */
    getMyFollowing: (
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getMyFollowers: (
      query: {
        /** @default "" */
        name?: string;
        /** @default "" */
        username?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @tags user-controller
     * @name GetUserCredits
     * @request GET:/v1/user/me/credits
     * @secure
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
     */
    getCreditsUsage: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @tags coin-transaction-controller
     * @name ListTransactions
     * @request GET:/v1/transactions
     * @secure
     */
    listTransactions: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
    ) =>
      this.request<PageCoinTransactionVO, void>({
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
     */
    getNewsByActing: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @tags lab-controller
     * @name GetTeamInLab
     * @request GET:/v1/lab/{id}/team
     * @secure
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
     * @name GetMyTeamInMyLab
     * @request GET:/v1/lab/me/team
     * @secure
     */
    getMyTeamInMyLab: (params: RequestParams = {}) =>
      this.request<MyTeamLabDTO, void>({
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
     */
    getProviderByDomain: (
      query: {
        domain: string;
      },
      params: RequestParams = {}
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
     */
    exchangeProviderAuthorizationCode: (
      query: {
        providerId: string;
        code: string;
        redirectUri: string;
      },
      params: RequestParams = {}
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
     */
    removeMemberFromSharingAccount: (
      userId: string,
      query?: {
        removeFromProjects?: boolean;
      },
      params: RequestParams = {}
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
     */
    leaveAccountSharingParticipation: (
      accountSharingUserId: string,
      query?: {
        leaveProjects?: boolean;
      },
      params: RequestParams = {}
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
