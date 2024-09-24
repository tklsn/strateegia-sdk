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
  acting?:
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT";
  discoverStrateegia?:
    | "TOLD_ME"
    | "JOB"
    | "FACULTY"
    | "GOOGLE"
    | "LINKEDIN"
    | "YOUTUBE"
    | "TWITTER"
    | "OTHER";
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
  type:
    | "BASIC"
    | "PRO"
    | "TEAM"
    | "BUSINESS"
    | "COMPANY"
    | "ENTERPRISE"
    | "ECOSYSTEM"
    | "CUSTOM";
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
  acting?: (
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT"
  )[];
  learnUrl: string;
  newsColor:
    | "PURPLE"
    | "BLUE"
    | "TEAL"
    | "ORANGE"
    | "MAGENTA"
    | "PINK"
    | "YELLOW";
  language: "PT_BR" | "EN_US" | "ES_ES";
  /** @uniqueItems true */
  journeyIds?: string[];
  externalLink: boolean;
}

export interface NewsResponseDTO {
  id?: string;
  text: string;
  buttonText: string;
  acting?: (
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT"
  )[];
  learnUrl: string;
  newsColor:
    | "PURPLE"
    | "BLUE"
    | "TEAL"
    | "ORANGE"
    | "MAGENTA"
    | "PINK"
    | "YELLOW";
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
  acting?:
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT";
  discoverStrateegia?:
    | "TOLD_ME"
    | "JOB"
    | "FACULTY"
    | "GOOGLE"
    | "LINKEDIN"
    | "YOUTUBE"
    | "TWITTER"
    | "OTHER";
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
  acting?:
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT";
  discoverStrateegia?:
    | "TOLD_ME"
    | "JOB"
    | "FACULTY"
    | "GOOGLE"
    | "LINKEDIN"
    | "YOUTUBE"
    | "TWITTER"
    | "OTHER";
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
  acting?: (
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT"
  )[];
  learnUrl: string;
  newsColor:
    | "PURPLE"
    | "BLUE"
    | "TEAL"
    | "ORANGE"
    | "MAGENTA"
    | "PINK"
    | "YELLOW";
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
  planType:
    | "BASIC"
    | "PRO"
    | "TEAM"
    | "BUSINESS"
    | "COMPANY"
    | "ENTERPRISE"
    | "ECOSYSTEM"
    | "CUSTOM";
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
  acting:
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT";
  discoverStrateegia:
    | "TOLD_ME"
    | "JOB"
    | "FACULTY"
    | "GOOGLE"
    | "LINKEDIN"
    | "YOUTUBE"
    | "TWITTER"
    | "OTHER";
}

export interface UpdateStrateegiaUsageDTO {
  strateegiaUsage: "WORK" | "PERSONAL" | "EDUCATION";
}

export interface UpdateDiscoverDTO {
  discoverStrateegia:
    | "TOLD_ME"
    | "JOB"
    | "FACULTY"
    | "GOOGLE"
    | "LINKEDIN"
    | "YOUTUBE"
    | "TWITTER"
    | "OTHER";
}

export interface UpdateActingDTO {
  acting:
    | "BUSINESS_OWNER"
    | "PRINCIPAL"
    | "TEAM_LEADER"
    | "TEAM_MEMBER"
    | "FREELANCER"
    | "TEACHER"
    | "STUDENT";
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
  type:
    | "BASIC"
    | "PRO"
    | "TEAM"
    | "BUSINESS"
    | "COMPANY"
    | "ENTERPRISE"
    | "ECOSYSTEM"
    | "CUSTOM";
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
  planType:
    | "BASIC"
    | "PRO"
    | "TEAM"
    | "BUSINESS"
    | "COMPANY"
    | "ENTERPRISE"
    | "ECOSYSTEM"
    | "CUSTOM";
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
