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

type UtilRequiredKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

export interface UpdateWritingStyleDTO {
  pt_acronym: string;
  es_acronym: string;
  en_acronym: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface WritingStylesResponseDTO {
  id?: string;
  pt_acronym?: string;
  es_acronym?: string;
  en_acronym?: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface UpdateQuestionSummaryDTO {
  summary: string;
}

export interface QuestionSentimentResponseDTO {
  /** @format double */
  positive: number;
  /** @format double */
  neutral: number;
  /** @format double */
  negative: number;
  /** @format double */
  compound: number;
}

export interface QuestionSummaryResponseDTO {
  id?: string;
  divergence_point_id: string;
  question_id: string;
  summary: string;
  sentiment: QuestionSentimentResponseDTO;
  outdated: boolean;
  hide_for_innovator: boolean;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface UpdateProjectDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 300
   */
  description?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
}

export interface ConnectionLinkResponseDTO {
  id: string;
  title: string;
  url: string;
  /** @format date-time */
  created_at: string;
  created_by?: string;
  /** @format date-time */
  updated_at: string;
  updated_by?: string;
}

export interface LabResponseDTO {
  id: string;
  name?: string;
  owner_name: string;
  logo?: string;
}

export interface MapItem {
  id: string;
  title: string;
}

export interface ProjectMemberResponseDTO {
  id: string;
  name: string;
  username: string;
  project_roles: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
  avatar_url?: string;
  status: "PENDING_APPROVAL" | "PENDING_NDA" | "ACTIVE";
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface ProjectResponseDTO {
  id?: string;
  title: string;
  description?: string;
  users: ProjectMemberResponseDTO[];
  maps: MapItem[];
  connection_links: ConnectionLinkResponseDTO[];
  /** @format date-time */
  created_at?: string;
  lab: LabResponseDTO;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  request_nda: boolean;
  pro: boolean;
  ai_enabled: boolean;
}

export interface UpdateNoticePointDTO {
  description: string;
  send_email: boolean;
}

export interface NoticePointResponseDTO {
  id?: string;
  map_id: string;
  position: PositionDTO;
  description: string;
  send_email: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  visible: boolean;
}

export interface PositionDTO {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export interface CreateOrUpdateMapDTO {
  /**
   * @minLength 0
   * @maxLength 35
   */
  title: string;
}

export interface MapResponseDTO {
  id?: string;
  project_id: string;
  title: string;
  points: PointItem[];
  /** @format date-time */
  created_at?: string;
}

export interface PointItem {
  id: string;
  position: Position;
  point_type: "DIVERGENCE" | "ESSAY" | "CONVERSATION" | "CONVERGENCE" | "NOTICE" | "MONITOR";
  visible: boolean;
}

export interface Position {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export interface CreateCriteriaRequestDTO {
  description: string;
  name: string;
  shared_with_creator_lab: boolean;
  shared_with_labs: boolean;
  /** @uniqueItems true */
  shared_with_labs_ids: string[];
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatar_url?: string;
  is_assistant?: boolean;
  assistant?: boolean;
}

export interface CriteriaResponseDTO {
  id?: string;
  name: string;
  description: string;
  shared_with_creator_lab: boolean;
  shared_with_labs: boolean;
  /** @uniqueItems true */
  shared_with_labs_ids: string[];
  author: Author;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  /** @format date-time */
  updated_at?: string;
  updated_by?: string;
  default: boolean;
}

export interface AnswerBelief {
  question_id: string;
  /** @format int32 */
  environment: number;
  options: OptionBelief[];
}

export interface AnswerConvergencePointDTO {
  /**
   * @maxItems 2147483647
   * @minItems 1
   */
  answers: AnswerBelief[];
}

export interface OptionBelief {
  option_id: string;
  /** @format int32 */
  belief: number;
}

export interface Answer {
  question_id: string;
  text: string;
  /** @format int32 */
  environment: number;
  options: Option[];
}

export interface ConvergencePointAnswerResponseDTO {
  id: string;
  convergence_point_id: string;
  answers: Answer[];
  created_by?: string;
}

export interface Option {
  option_id: string;
  text: string;
  /** @format int32 */
  belief: number;
}

export interface UpdateCheckpointDTO {
  /** @format date-time */
  opening_date: string;
  description: string;
  meeting_place?: string;
}

export interface CheckpointResponseDTO {
  id?: string;
  map_id: string;
  /** @format date-time */
  opening_date: string;
  description: string;
  meeting_place?: string;
  position: PositionDTO;
  status: "SCHEDULED" | "OPEN" | "CLOSED";
  /** @format date-time */
  closed_at?: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  visible: boolean;
}

export interface UpdateBehavioralProfileDTO {
  acronym: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface BehavioralProfileResponseDTO {
  id?: string;
  acronym: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface AssistantDTO {
  name: string;
  years_old: string;
  formation: string;
  behavioral_profile_id: string;
  narrative_style_id: string;
  gender: string;
  ethnicity: string;
  objectives?: string;
  restrictions?: string;
  guidelines?: string;
  clarification?: string;
  public?: boolean;
  specialized_knowledge: string;
  instructions?: string;
  model_id?: string;
  /** @uniqueItems true */
  shared_journey_ids: string[];
  shared_lab?: boolean;
  /** @uniqueItems true */
  shared_lab_ids: string[];
}

export interface AssistantResponseDTO {
  id?: string;
  name?: string;
  years_old?: string;
  behavioral_profile_id?: string;
  narrative_style_id?: string;
  gender?: string;
  ethnicity?: string;
  formation?: string;
  objectives?: string;
  restrictions?: string;
  guidelines?: string;
  clarification?: string;
  specialized_knowledge?: string;
  public?: boolean;
  instructions?: string;
  model_id?: string;
  created_by?: string;
  /** @uniqueItems true */
  shared_journey_ids: string[];
  shared_lab?: boolean;
  /** @uniqueItems true */
  shared_lab_ids: string[];
}

export interface UpdateAppletDTO {
  title: string;
  description?: string;
  url: string;
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface AppletResponseDTO {
  id?: string;
  title: string;
  description?: string;
  url: string;
}

export interface CreateWritingStyleDTO {
  pt_acronym: string;
  es_acronym: string;
  en_acronym: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface CreateQuestionCommentDTO {
  text: string;
}

export interface CommentAgreementResponseDTO {
  user_id: string;
  name: string;
}

export interface QuestionCommentResponseDTO {
  id?: string;
  divergence_point_id: string;
  question_id: string;
  text: string;
  parent_id?: string;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  author?: Author;
  /** @format int32 */
  reply_count?: number;
  agreed: boolean;
  agreements: CommentAgreementResponseDTO[];
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface CreateProjectDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  title: string;
  lab_owner_id: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  template_id?: string;
  /**
   * @minLength 0
   * @maxLength 300
   */
  description?: string;
}

export interface CreateMapByTemplateDTO {
  template_id: string;
}

export interface AddProjectUsersDTO {
  users?: string[];
  emails?: string[];
  usernames?: string[];
}

export interface ProjectInviteResponseDTO {
  id?: string;
  project_id: string;
  code: string;
  approve_all: boolean;
  /** @format date-time */
  created_at?: string;
}

export interface CreateConnectionLinkDTO {
  /**
   * @minLength 1
   * @maxLength 150
   */
  title: string;
  url: string;
}

export interface GetJourneyUsersDTO {
  /** @uniqueItems true */
  journey_ids: string[];
}

export interface ProjectInviteUserResponseDTO {
  id?: string;
  title: string;
  user: ProjectMember;
}

export interface ProjectMember {
  id: string;
  name: string;
  email: string;
  username: string;
  project_roles: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
  bio?: string;
  avatar_url?: string;
  status: "PENDING_APPROVAL" | "PENDING_NDA" | "ACTIVE";
  accept_nda: boolean;
  language: "PT_BR" | "EN_US" | "ES_ES";
  /** @format date-time */
  created_at?: string;
  is_active: boolean;
  projectRole?: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
  is_pending_approval: boolean;
  is_pending_nda: boolean;
}

export interface AgreementDTO {
  user_id: string;
  name: string;
  /** @format date-time */
  created_at: string;
}

export interface MonitorPointStatusResponseDTO {
  id: string;
  monitor_point_id?: string;
  message?: string;
  author?: Author;
  /** @format date-time */
  created_at: string;
  /** @uniqueItems true */
  agreements: AgreementDTO[];
  monitor_type: string;
}

export type QualitativeMonitorPointStatusResponseDTO = UtilRequiredKeys<
  MonitorPointStatusResponseDTO,
  "id" | "created_at" | "agreements"
> & {
  value: "IN_PROGRESS" | "SUSPENDED" | "COMPLETED";
};

export type QuantitativeMonitorPointStatusResponseDTO = UtilRequiredKeys<
  MonitorPointStatusResponseDTO,
  "id" | "created_at" | "agreements"
> & {
  /** @format double */
  value: number;
};

export interface CreateMonitorPointStatusCommentRequestDTO {
  text: string;
}

export interface MonitorPointStatusCommentResponseDTO {
  id: string;
  monitor_point_id: string;
  monitor_point_status_id: string;
  text: string;
  /** @uniqueItems true */
  agreements: AgreementDTO[];
  agreed: boolean;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  author?: Author;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface MonitorPointAnalysisRequestDTO {
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface MonitorPointAnalysisResponseDTO {
  analysis?: string;
  /** @format date-time */
  created_at?: string;
}

export interface CreateNoticePointDTO {
  position: PositionDTO;
  description: string;
  send_email: boolean;
  visible: boolean;
}

export interface CreateMonitorPointRequestDTO {
  position: PositionDTO;
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
  /**
   * @minLength 3
   * @maxLength 1000
   */
  description: string;
  /** @format date-time */
  conclusion_date: string;
  monitor_type: string;
}

export type CreateQualitativeMonitorPointRequestDTO = UtilRequiredKeys<
  CreateMonitorPointRequestDTO,
  "position" | "name" | "description" | "conclusion_date"
>;

export type CreateQuantitativeMonitorPointRequestDTO = UtilRequiredKeys<
  CreateMonitorPointRequestDTO,
  "position" | "name" | "description" | "conclusion_date"
> & {
  /** @format double */
  goal: number;
  type: string;
  flow: string;
};

export interface MonitorPointResponseDTO {
  id?: string;
  map_id: string;
  position: PositionDTO;
  name: string;
  description: string;
  /** @format date-time */
  conclusion_date: string;
  current_status?: QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO;
  visible: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  monitor_type: string;
}

export type QualitativeMonitorPointResponseDTO = UtilRequiredKeys<
  MonitorPointResponseDTO,
  "map_id" | "position" | "name" | "description" | "conclusion_date" | "visible"
>;

export type QuantitativeMonitorPointResponseDTO = UtilRequiredKeys<
  MonitorPointResponseDTO,
  "map_id" | "position" | "name" | "description" | "conclusion_date" | "visible"
> & {
  /** @format double */
  goal: number;
  type: string;
  flow: string;
};

export interface CreateEssayPointDTO {
  position: PositionDTO;
  essay_theme: string;
  essay_language: string;
  thematic?: string;
  incognito_mode: boolean;
  individual_mode: boolean;
  multiple_response_mode: boolean;
  user_evaluation_mode: boolean;
  type: "ESSAY" | "CHALLENGING_SITUATION" | "SUBJECTIVE_QUESTION";
  approved: boolean;
  support_texts: string[];
  visible: boolean;
  /** @uniqueItems true */
  criteria_ids: string[];
}

export interface Ancestor {
  project_id?: string;
  map_id?: string;
  divergence_point_id?: string;
  question_comment_id?: string;
  essay_point_id?: string;
  checkpoint_id?: string;
  convergence_point_id?: string;
  notice_point_id?: string;
  convergence_point_answer_id?: string;
  checkpoint_comment_id?: string;
  map_snapshot_id?: string;
  question_summary_id?: string;
  essay_point_response_id?: string;
  monitor_point_id?: string;
  monitor_point_comment_id?: string;
  criteria_id?: string;
}

export interface Criteria {
  description: string;
  json_key: string;
  name: string;
  author: Author;
  shared_with_creator_lab: boolean;
  shared_with_labs: boolean;
  /** @uniqueItems true */
  shared_with_labs_ids: string[];
  active: boolean;
  id?: string;
  /** @format int64 */
  version?: number;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  /** @format date-time */
  updated_at?: string;
  updated_by?: string;
  /** @uniqueItems true */
  ancestors: Ancestor[];
}

export type DefaultCriteria = UtilRequiredKeys<
  Criteria,
  | "description"
  | "json_key"
  | "name"
  | "author"
  | "shared_with_creator_lab"
  | "shared_with_labs"
  | "shared_with_labs_ids"
  | "active"
  | "ancestors"
> & {
  pt_description: string;
  es_description: string;
  en_description: string;
  pt_json_key: string;
  es_json_key: string;
  en_json_key: string;
  pt_name: string;
  es_name: string;
  en_name: string;
};

export interface EssayPointDTO {
  id?: string;
  map_id: string;
  position: PositionDTO;
  type: string;
  theme: string;
  thematic?: string;
  language: string;
  support_texts: string[];
  incognito_mode: boolean;
  individual_mode: boolean;
  multiple_response_mode: boolean;
  user_evaluation_mode: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  visible: boolean;
  /** @uniqueItems true */
  criteria?: (DefaultCriteria | UserCriteria)[];
}

export type UserCriteria = UtilRequiredKeys<
  Criteria,
  | "description"
  | "json_key"
  | "name"
  | "author"
  | "shared_with_creator_lab"
  | "shared_with_labs"
  | "shared_with_labs_ids"
  | "active"
  | "ancestors"
>;

export interface CreateDivergencePointDTO {
  tool_id: string;
  position: PositionDTO;
  introduction?: string;
  approved?: boolean;
  visible: boolean;
}

export interface AttachedLinkResponseDTO {
  id: string;
  title: string;
  url?: string;
  author: Author;
}

export interface DivergencePointResponseDTO {
  id?: string;
  map_id: string;
  position: PositionDTO;
  tool: ToolResponseDTO;
  attached_links: AttachedLinkResponseDTO[];
  incognito_mode: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  approved?: boolean;
  introduction?: string;
  visible: boolean;
}

export interface QuestionItem {
  id: string;
  question: string;
}

export interface ReferenceItem {
  description: string;
  url?: string;
}

export interface ToolResponseDTO {
  id: string;
  title: string;
  description?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  author: Author;
  questions: QuestionItem[];
  references: ReferenceItem[];
  /** @format date-time */
  created_at: string;
  created_by: string;
  /** @format date-time */
  updated_at: string;
  updated_by: string;
}

export interface CreateConvergencePointDTO {
  /**
   * @maxItems 10
   * @minItems 1
   */
  questions: QuestionDTO[];
  /** @format date-time */
  closing_date: string;
  position: PositionDTO;
  visible: boolean;
}

export interface OptionDTO {
  text: string;
}

export interface QuestionDTO {
  text: string;
  /**
   * @maxItems 30
   * @minItems 1
   */
  options: OptionDTO[];
}

export interface ConvergencePointResponseDTO {
  id?: string;
  map_id: string;
  /** @format date-time */
  last_response_time?: string;
  /** @format date-time */
  effective_closing_date?: string;
  /** @format date-time */
  closing_date: string;
  questions: Question[];
  position: PositionDTO;
  status: "OPEN" | "CLOSED";
  /** @format int32 */
  answer_count: number;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  visible: boolean;
}

export interface Question {
  id: string;
  text: string;
  /** @format double */
  environment_lateo?: number;
  /** @format double */
  environment_average?: number;
  /** @format double */
  convergence_consensus_index?: number;
  lateo_decision?: "SECURE" | "TEMERARIOUS" | "INSECURE";
  options: Option[];
}

export interface CreateCheckpointDTO {
  /** @format date-time */
  opening_date: string;
  description: string;
  position: PositionDTO;
  meeting_place?: string;
  visible: boolean;
}

export interface CreateEssayPointResponseDTO {
  /**
   * @minLength 0
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 4000
   */
  text: string;
}

export interface EssayPointResponseDTO {
  id?: string;
  essay_point_id: string;
  title?: string;
  text: string;
  author: Author;
  parent_id?: string;
  /** @format int32 */
  reply_count: number;
  agreed: boolean;
  agreements: AgreementDTO[];
  evaluation_result?: EvaluationResult;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface EvaluationResult {
  result?: string;
  criteria?: Criteria[];
  /** @format double */
  base_grade?: number;
}

export interface ReplyEssayPointResponseDTO {
  /**
   * @minLength 0
   * @maxLength 3000
   */
  text: string;
}

export interface CreateEssayPointSubjectiveQuestionMaterialDTO {
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface EssayPointSubjectiveQuestionMaterialDTO {
  question?: string;
  support?: string;
}

export interface CreateEssayPointChallengingSituationMaterialDTO {
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface EssayPointMaterialChallengingSituationMaterialDTO {
  situation?: string;
  phrase?: string;
}

export interface QuestionCommentLLMRequestDTO {
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface QuestionCommentLLMSummarysResultResponseDTO {
  id: string;
  summary?: string;
  outdated: boolean;
  /** @format date-time */
  created_at: string;
}

export interface GPTQuestionSummaryRequestDTO {
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface GPTQuestionSummaryResponseDTO {
  id?: string;
  divergence_point_id: string;
  question_id: string;
  summary: string;
  outdated: boolean;
  hide_for_innovator: boolean;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface CreateDryRunQuestionCommentDTO {
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
  response_size: "SMALL" | "MEDIUM" | "LARGE";
  type?: "BASIC" | "ADVANCED";
}

export interface Maturity {
  /** @format float */
  rating?: number;
  quality_of_discussion?: string;
  mutual_respect?: string;
  flexibility_and_openness?: string;
  diversity_of_perspectives?: string;
  focus_on_topic?: string;
}

export interface QuestionCommentLLMAnalysisResultResponseDTO {
  id: string;
  summary?: string;
  roles?: Roles;
  propositions?: string[];
  maturity: Maturity;
  outdated: boolean;
  /** @format date-time */
  created_at: string;
}

export interface Roles {
  motivators?: string[];
  critics?: string[];
}

export interface CreateAttachedLinkDTO {
  title: string;
  url: string;
}

export interface CreateDivergencePointMaterialDTO {
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface DivergencePointMaterialResponseDTO {
  theme_introduction: string;
  questions: string[];
}

export interface CreateCheckpointCommentDTO {
  text: string;
}

export interface CheckpointCommentResponseDTO {
  id?: string;
  checkpoint_id: string;
  text: string;
  author: Author;
  parent_id?: string;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  /** @format int32 */
  reply_count?: number;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface CreateChatRoomRequestDTO {
  assistant_id: string;
}

export interface ChatAssistant {
  id: string;
  name: string;
}

export interface ChatRoomResponseDTO {
  id?: string;
  owner: Owner;
  chat_assistant: ChatAssistant;
  status: string;
  /** @format date-time */
  created_at?: string;
}

export interface Owner {
  id: string;
  name: string;
}

export interface CreateBehavioralProfileDTO {
  acronym: string;
  pt_text: string;
  es_text: string;
  en_text: string;
}

export interface CreateAppletDTO {
  title: string;
  description?: string;
  url: string;
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface GptLearnDTO {
  query: string;
}

export interface ChatChoice {
  /** @format int32 */
  index: number;
  message: ChatMessage;
  finish_reason?: string;
}

export interface ChatCompletion {
  id: string;
  /** @format int64 */
  created: number;
  model: string;
  choices: ChatChoice[];
  usage?: Usage;
  system_fingerprint?: string;
}

export interface ChatMessage {
  role: string;
  message_content?: ListContent | TextContent;
  name?: string;
  function_call?: FunctionCall;
  tool_calls?: Function[];
  tool_call_id?: string;
  content?: string;
}

export type Content = object;

export type ContentPart = object;

export type Function = ToolCall & {
  id: string;
  function: FunctionCall;
};

export interface FunctionCall {
  name_or_null?: string;
  arguments_or_null?: string;
  name: string;
  arguments: string;
}

export type ListContent = Content & {
  content: ContentPart[];
};

export type TextContent = Content & {
  content: string;
};

export type ToolCall = object;

export interface Usage {
  /** @format int32 */
  prompt_tokens?: number;
  /** @format int32 */
  completion_tokens?: number;
  /** @format int32 */
  total_tokens?: number;
}

export interface UpdateQuestionSummaryHideDTO {
  hide: boolean;
}

export interface MapItemPositionDTO {
  map_id: string;
  /** @format int32 */
  new_map_position: number;
}

export interface UpdateProjectVisibilityDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 300
   */
  description?: string;
  /** @format double */
  price?: number;
  /** @format int32 */
  vacancy_count?: number;
  /** @format date-time */
  start_content_date?: string;
  /** @format date-time */
  final_public_date?: string;
  visibility: "PRIVATE" | "PUBLIC";
  request_nda: boolean;
}

export interface ProjectRolesNewUserDTO {
  project_role: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
}

export interface AnswerProjectNdaDTO {
  answer: boolean;
}

export interface ApproveProjectUsersDTO {
  ids: string[];
}

export interface UpdateProjectRequestNdaDTO {
  request_nda: boolean;
}

export interface UpdateProjectInviteDTO {
  approve_all: boolean;
}

export interface UpdateVisibilityDTO {
  visible: boolean;
}

export interface CreateMonitorPointStatusRequestDTO {
  message?: string;
  monitor_type: string;
}

export type CreateQualitativeMonitorPointStatusRequestDTO = CreateMonitorPointStatusRequestDTO & {
  value: string;
};

export type CreateQuantitativeMonitorPointStatusRequestDTO = CreateMonitorPointStatusRequestDTO & {
  /** @format double */
  value: number;
};

export interface UpdateDivergencePointIncognitoModeDTO {
  incognito_mode: boolean;
}

export interface UpdateConvergencePointDTO {
  /** @format date-time */
  closing_date: string;
}

export interface ChatWindowMessageResponseDTO {
  text: string;
  author: string;
  /** @format date-time */
  created_at: string;
  type: string;
}

export interface ChatWindowResponseDTO {
  id: string;
  summary?: string;
  /** @format int32 */
  available_tokens?: number;
  messages?: ChatWindowMessageResponseDTO[];
}

export interface SendMessageToChatRoomRequestDTO {
  message: string;
}

export interface ChatWindowLastResponseResponseDTO {
  id: string;
  summary?: string;
  /** @format int32 */
  available_tokens?: number;
  last_message: ChatWindowMessageResponseDTO;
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

export interface PageWritingStylesResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: WritingStylesResponseDTO[];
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
  /** @format int32 */
  page_number?: number;
  /** @format int32 */
  page_size?: number;
  paged?: boolean;
  unpaged?: boolean;
}

export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface PageQuestionCommentResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: QuestionCommentResponseDTO[];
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

export interface LabVO {
  id: string;
  name?: string;
  owner_name: string;
}

export interface ProjectVO {
  id: string;
  title: string;
}

export interface ProjectsGroupedByLabVO {
  lab: LabVO;
  projects: ProjectVO[];
}

export interface AuthorScoreDTO {
  id: string;
  name: string;
  /** @format double */
  f1: number;
  /** @format double */
  f2: number;
  /** @format double */
  f3: number;
  /** @format double */
  f4: number;
  /** @format double */
  f5: number;
  /** @format double */
  f6: number;
  /** @format int64 */
  metrica1: number;
  /** @format double */
  metrica2: number;
  /** @format int64 */
  score: number;
  /** @format double */
  total_average: number;
}

export interface ProjectMemberResponseInternalDTO {
  id: string;
  name: string;
  email: string;
  username: string;
  project_roles: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
  bio?: string;
  avatar_url?: string;
  status: "PENDING_APPROVAL" | "PENDING_NDA" | "ACTIVE";
  language: "PT_BR" | "EN_US" | "ES_ES";
}

export interface ProjectMemberStatisticsVO {
  id: string;
  name: string;
  /** @format int32 */
  agreements_comments_count: number;
  /** @format int32 */
  total_comments_count: number;
  /** @format int32 */
  parent_comments_count: number;
  /** @format int32 */
  reply_comments_count: number;
  /** @format int32 */
  answered_questions_count: number;
}

export interface ProjectStatisticsVO {
  id: string;
  title: string;
  /** @format date-time */
  created_at: string;
  /** @format int32 */
  people_active_count: number;
  /** @format int32 */
  divergence_points_count: number;
  /** @format int32 */
  question_count: number;
  /** @format int32 */
  total_comments_count: number;
  /** @format int32 */
  parent_comments_count: number;
  /** @format int32 */
  reply_comments_count: number;
  /** @format int32 */
  replied_parent_comments_count: number;
  /** @format int32 */
  agreements_comments_count: number;
  /** @format double */
  participation: number;
  /** @format int32 */
  potential: number;
  /** @format double */
  ief: number;
  /** @format double */
  iep: number;
  /** @format double */
  ied: number;
}

export interface MapStatisticsVO {
  id: string;
  title: string;
  /** @format date-time */
  created_at: string;
  /** @format int32 */
  people_active_count: number;
  /** @format int32 */
  divergence_points_count: number;
  /** @format int32 */
  question_count: number;
  /** @format int32 */
  total_comments_count: number;
  /** @format int32 */
  parent_comments_count: number;
  /** @format int32 */
  reply_comments_count: number;
  /** @format int32 */
  replied_parent_comments_count: number;
  /** @format int32 */
  agreements_comments_count: number;
  /** @format double */
  participation: number;
  /** @format int32 */
  potential: number;
  /** @format double */
  ief: number;
  /** @format double */
  iep: number;
  /** @format double */
  ied: number;
}

export interface CommentEngagementByDivergencePointVO {
  id: string;
  title: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  /** @format date-time */
  created_at: string;
  /** @format int32 */
  people_active_count: number;
  /** @format int32 */
  question_count: number;
  /** @format int32 */
  total_comments_count: number;
  /** @format int32 */
  parent_comments_count: number;
  /** @format int32 */
  reply_comments_count: number;
  /** @format int32 */
  agreements_comments_count: number;
  /** @format double */
  participation: number;
  /** @format int32 */
  potential: number;
  /** @format double */
  ief: number;
  /** @format double */
  iep: number;
  /** @format double */
  ied: number;
}

export interface ProjectParticipationResponseDTO {
  project_role: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
  /** @format int64 */
  count: number;
}

export interface PageProjectSummaryDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: ProjectSummaryDTO[];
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

export interface ProjectMemberStatusResponseDTO {
  project_roles: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
  status: "PENDING_APPROVAL" | "PENDING_NDA" | "ACTIVE";
}

export interface ProjectSummaryDTO {
  id: string;
  title: string;
  description?: string;
  /** @format int32 */
  member_count: number;
  /** @format int32 */
  member_active_count: number;
  /** @format int32 */
  member_pending_nda_count: number;
  /** @format int32 */
  member_pending_approval_count: number;
  /** @format date-time */
  created_at?: string;
  lab: LabResponseDTO;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  my_member_info: ProjectMemberStatusResponseDTO;
  request_nda: boolean;
  pro: boolean;
}

export interface ProjectSummaryReportCountVO {
  /** @format int32 */
  awaiting_approval?: number;
  /** @format int32 */
  pending_approval?: number;
  /** @format int32 */
  pending_nda?: number;
}

export interface ProjectSummaryReportVO {
  project_role: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
  count: ProjectSummaryReportCountVO;
}

export interface PageProjectExploreDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: ProjectExploreDTO[];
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

export interface ProjectExploreDTO {
  id?: string;
  title: string;
  description?: string;
  /** @format int32 */
  member_count: number;
  /** @format int32 */
  member_active_count: number;
  author?: Author;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  lab: LabResponseDTO;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  my_member_info?: ProjectMemberStatusResponseDTO;
  pro: boolean;
}

export interface Agreement {
  user_id: string;
  name: string;
  /** @format date-time */
  created_at: string;
}

export interface MonitorPointStatusCommentGroupedByStatus {
  id?: string;
  monitor_point_id?: string;
  value?: string;
  message?: string;
  /** @format date-time */
  created_at?: string;
  /** @uniqueItems true */
  agreements: Agreement[];
  author?: Author;
  replies?: Reply[];
}

export interface Reply {
  id?: string;
  monitor_point_status_id: string;
  text?: string;
  author?: Author;
  /** @format date-time */
  created_at?: string;
  /** @uniqueItems true */
  agreements: Agreement[];
  active?: boolean;
}

export interface AccountPlanUsageSummaryResponseDTO {
  my_account: AccountPlanUsageVO;
  sharing_members?: AccountPlanUsageVO[];
  participation?: AccountPlanUsageVO[];
}

export interface AccountPlanUsageVO {
  id: string;
  /** @format int32 */
  projects_created: number;
  /** @format int32 */
  users_added: number;
  /** @format int32 */
  pro_projects_created: number;
  /** @format int32 */
  basic_projects_created: number;
}

export interface AccountPlanUsageLabsVO {
  id: string;
  name: string;
  username: string;
  lab_name?: string;
  plan_type: "BASIC" | "PRO" | "TEAM" | "BUSINESS" | "COMPANY" | "ENTERPRISE" | "ECOSYSTEM" | "CUSTOM";
  /** @format int32 */
  project_limit?: number;
  usage?: AccountPlanUsageVO;
}

export interface PageDivergencePointResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: DivergencePointResponseDTO[];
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

export interface WordCloudResponseDTO {
  words: string;
}

export interface LabStatisticsVO {
  id: string;
  title: string;
  description?: string;
  /** @format date-time */
  created_at: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  /** @format int32 */
  people: number;
  /** @format int64 */
  divergence_points_count: number;
  /** @format int64 */
  total_comments_count: number;
  admin?: ProjectMemberResponseDTO;
}

export interface PageLabStatisticsVO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: LabStatisticsVO[];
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

export interface PageProjectViewVO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: ProjectViewVO[];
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

export interface ProjectViewVO {
  id: string;
  title: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
}

export interface Lab {
  id: string;
  name?: string;
  logo?: string;
  owner_name: string;
  custom_subdomain?: string;
}

export interface LabRolesCountDTO {
  lab: Lab;
  /** @format int32 */
  admin: number;
  /** @format int32 */
  mentor: number;
  /** @format int32 */
  innovator: number;
}

export interface PageLabRolesCountDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: LabRolesCountDTO[];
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

export interface JourneySummaryDTO {
  journey_id?: string;
  journey_title: string;
  journey_details_count: JourneySummaryDetailsCountDTO;
  journey_members: JourneySummaryMemberDTO[];
  journey_color: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface JourneySummaryDetailsCountDTO {
  /** @format int32 */
  member_count: number;
  /** @format int32 */
  active_members_count: number;
  /** @format int32 */
  mentors_count: number;
  /** @format int32 */
  interactions_count: number;
  /** @format int32 */
  divergence_points_count: number;
  /** @format int32 */
  text_evaluation_points_count: number;
  /** @format int32 */
  convergence_points_count: number;
  /** @format int32 */
  checkpoint_points_count: number;
  /** @format int32 */
  notice_points_count: number;
  /** @format int32 */
  start_points_count: number;
}

export interface JourneySummaryMemberDTO {
  member_id: string;
  member_name: string;
  member_avatar_url?: string;
  member_username: string;
  member_journey_role: string;
  /** @format int32 */
  divergence_points_count: number;
  /** @format int32 */
  text_evaluation_points_count: number;
  /** @format int32 */
  convergence_points_count: number;
  /** @format int32 */
  checkpoint_points_count: number;
  /** @format int32 */
  notice_points_count: number;
  /** @format int32 */
  start_points_count: number;
  active: boolean;
  metrics?: Metrics;
}

export interface Metrics {
  /** @format double */
  f1: number;
  /** @format double */
  f2: number;
  /** @format double */
  f3: number;
  /** @format double */
  f4: number;
  /** @format double */
  f5: number;
  /** @format double */
  f6: number;
  /** @format int64 */
  metrica1: number;
  /** @format double */
  metrica2: number;
  /** @format int64 */
  score: number;
  /** @format double */
  total_average: number;
}

export interface PageJourneySummaryDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: JourneySummaryDTO[];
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

export interface EssayPointDetailDTO {
  id?: string;
  map_id: string;
  position: PositionDTO;
  type: string;
  theme: string;
  thematic?: string;
  language: string;
  support_texts: string[];
  incognito_mode: boolean;
  individual_mode: boolean;
  multiple_response_mode: boolean;
  user_evaluation_mode: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  has_answers: boolean;
  visible: boolean;
  /** @uniqueItems true */
  criteria?: (DefaultCriteria | UserCriteria)[];
}

export interface EssayPointEvaluationResult {
  essay_point_response_id: string;
  result?: string;
  criteria?: Criteria[];
  /** @format double */
  base_grade?: number;
}

export interface EssayPointResponse {
  id?: string;
  text: string;
  author: Author;
  parent_id?: string;
  /** @format int32 */
  reply_count: number;
  /** @uniqueItems true */
  agreements: Agreement[];
  essay_point_id: string;
  /** @format date-time */
  created_at?: string;
  agreed: boolean;
}

export interface EssayPointResponsesGroupedByParent {
  id?: string;
  title?: string;
  text: string;
  author: Author;
  parent_id?: string;
  /** @format int32 */
  reply_count: number;
  /** @uniqueItems true */
  agreements: Agreement[];
  essay_point_id: string;
  evaluation_result?: EssayPointEvaluationResult;
  responses: EssayPointResponse[];
  /** @format date-time */
  created_at?: string;
  agreed: boolean;
}

export interface UserEssayPointCountResponsesVO {
  /** @format int64 */
  total: number;
}

export interface DivergencePointQuestionResponseDTO {
  questions: QuestionItem[];
}

export interface PageGPTQuestionSummaryResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: GPTQuestionSummaryResponseDTO[];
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

export interface QuestionCommentContentResponseDTO {
  divergence_point_id: string;
  question_id: string;
  content: string;
  comments: string[];
}

export interface CommentAgreement {
  user_id: string;
  name: string;
  /** @format date-time */
  created_at: string;
}

export interface CommentVO {
  id: string;
  active: boolean;
  /** @format int64 */
  version: number;
  /** @format date-time */
  created_at: string;
  created_by: string;
  /** @format date-time */
  updated_at: string;
  updated_by: string;
  divergence_point_id: string;
  question_id: string;
  text: string;
  author: Author;
  parent_id?: string;
  /** @format int32 */
  reply_count?: number;
  /** @uniqueItems true */
  agreements: CommentAgreement[];
}

export interface CommentsByQuestionVO {
  question_id: string;
  comments: CommentVO[];
  /** @format int32 */
  comments_count: number;
}

export interface CountResponsesWithoutAssistantCommentDTO {
  /** @format int64 */
  total: number;
  /** @format int64 */
  missing: number;
}

export interface QuestionItemDTO {
  id: string;
  question: string;
  /** @format int32 */
  total_comments_count: number;
  /** @format int32 */
  parent_comments_count: number;
  /** @format int32 */
  reply_comments_count: number;
}

export interface CommentsGroupedByQuestionVO {
  id: string;
  comments: CommentVO[];
}

export interface DivergencePointCommentContributionResponseDTO {
  has_contributed: boolean;
}

export interface PageCriteriaResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CriteriaResponseDTO[];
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

export interface PageCheckpointCommentResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CheckpointCommentResponseDTO[];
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

export interface PageBehavioralProfileResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: BehavioralProfileResponseDTO[];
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

export interface PageAssistantResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: AssistantResponseDTO[];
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

export interface PageAppletResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: AppletResponseDTO[];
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

export interface DisapproveProjectUsersDTO {
  ids: string[];
}

export interface EssayPointResponseDeleteByUserResponseDTO {
  /** @uniqueItems true */
  ids: string[];
}

export namespace V1 {
  /**
   * No description
   * @tags writing-style-controller
   * @name GetById
   * @request GET:/v1/writing-styles/{id}
   * @secure
   * @response `200` `WritingStylesResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WritingStylesResponseDTO;
  }

  /**
   * No description
   * @tags writing-style-controller
   * @name UpdateWritingStyle
   * @request PUT:/v1/writing-styles/{id}
   * @secure
   * @response `200` `WritingStylesResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateWritingStyle {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateWritingStyleDTO;
    export type RequestHeaders = {};
    export type ResponseBody = WritingStylesResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Edit
   * @request PUT:/v1/question/summary/{questionSummaryId}
   * @secure
   * @response `200` `QuestionSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace Edit {
    export type RequestParams = {
      questionSummaryId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQuestionSummaryDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Delete
   * @request DELETE:/v1/question/summary/{questionSummaryId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace Delete {
    export type RequestParams = {
      questionSummaryId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetProjectById
   * @request GET:/v1/project/{id}
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetProjectById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name UpdateProjectInfo
   * @request PUT:/v1/project/{id}
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateProjectInfo {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProjectDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name DeleteProject
   * @request DELETE:/v1/project/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteProject {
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
   * @tags notice-point-controller
   * @name GetNoticePointById
   * @request GET:/v1/notice-point/{id}
   * @secure
   * @response `200` `NoticePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetNoticePointById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NoticePointResponseDTO;
  }

  /**
   * No description
   * @tags notice-point-controller
   * @name UpdateNoticePoint
   * @request PUT:/v1/notice-point/{id}
   * @secure
   * @response `200` `NoticePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateNoticePoint {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateNoticePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = NoticePointResponseDTO;
  }

  /**
   * No description
   * @tags notice-point-controller
   * @name DeleteNoticePoint
   * @request DELETE:/v1/notice-point/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteNoticePoint {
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
   * @tags map-controller
   * @name GetMapById
   * @request GET:/v1/map/{id}
   * @secure
   * @response `200` `MapResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetMapById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MapResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name UpdateMap
   * @request PUT:/v1/map/{id}
   * @secure
   * @response `200` `MapResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateMap {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateOrUpdateMapDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MapResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name DeleteMap
   * @request DELETE:/v1/map/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteMap {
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
   * @tags criteria-controller
   * @name GetCriteriaById
   * @request GET:/v1/criteria/{id}
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCriteriaById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name UpdateCriteria
   * @request PUT:/v1/criteria/{id}
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateCriteria {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCriteriaRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name DeleteCriteriaById
   * @request DELETE:/v1/criteria/{id}
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DeleteCriteriaById {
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
   * @tags convergence-point-controller
   * @name CloseConvergencePoint
   * @request PUT:/v1/convergence-point/{convergencePointId}/close
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace CloseConvergencePoint {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags convergence-point-answer-controller
   * @name UpdateConvergencePointAnswer
   * @request PUT:/v1/convergence-point/{convergencePointId}/answer
   * @secure
   * @response `200` `ConvergencePointAnswerResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateConvergencePointAnswer {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AnswerConvergencePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-answer-controller
   * @name AnswerConvergencePoint
   * @request POST:/v1/convergence-point/{convergencePointId}/answer
   * @secure
   * @response `201` `ConvergencePointAnswerResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace AnswerConvergencePoint {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AnswerConvergencePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-controller
   * @name GetCheckpointById
   * @request GET:/v1/checkpoint/{id}
   * @secure
   * @response `200` `CheckpointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCheckpointById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-controller
   * @name UpdateCheckpoint
   * @request PUT:/v1/checkpoint/{id}
   * @secure
   * @response `200` `CheckpointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateCheckpoint {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCheckpointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-controller
   * @name DeleteCheckpointById
   * @request DELETE:/v1/checkpoint/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteCheckpointById {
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
   * @tags checkpoint-controller
   * @name CloseCheckpointById
   * @request PUT:/v1/checkpoint/{id}/close
   * @secure
   * @response `200` `CheckpointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace CloseCheckpointById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name GetById1
   * @request GET:/v1/behavioral-profile/{id}
   * @secure
   * @response `200` `BehavioralProfileResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetById1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BehavioralProfileResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name UpdateWritingStyle1
   * @request PUT:/v1/behavioral-profile/{id}
   * @secure
   * @response `200` `BehavioralProfileResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateWritingStyle1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBehavioralProfileDTO;
    export type RequestHeaders = {};
    export type ResponseBody = BehavioralProfileResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetById2
   * @request GET:/v1/assistants/{id}
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetById2 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name UpdateAssistant
   * @request PUT:/v1/assistants/{id}
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateAssistant {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssistantDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name DeleteById
   * @request DELETE:/v1/assistants/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteById {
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
   * @tags applet-controller
   * @name UpdateApplet
   * @request PUT:/v1/applet/{id}
   * @secure
   * @response `200` `AppletResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateApplet {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAppletDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AppletResponseDTO;
  }

  /**
   * No description
   * @tags applet-controller
   * @name DeleteApplet
   * @request DELETE:/v1/applet/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteApplet {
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
   * @tags writing-style-controller
   * @name GetAllWritingStyles
   * @request GET:/v1/writing-styles
   * @secure
   * @response `200` `PageWritingStylesResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllWritingStyles {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageWritingStylesResponseDTO;
  }

  /**
   * No description
   * @tags writing-style-controller
   * @name CreateWritingStyle
   * @request POST:/v1/writing-styles
   * @secure
   * @response `201` `WritingStylesResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateWritingStyle {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWritingStyleDTO;
    export type RequestHeaders = {};
    export type ResponseBody = WritingStylesResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetReplyComments
   * @request GET:/v1/question/comment/{questionCommentId}/reply
   * @secure
   * @response `200` `PageQuestionCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetReplyComments {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageQuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name ReplyQuestionComment
   * @request POST:/v1/question/comment/{questionCommentId}/reply
   * @secure
   * @response `201` `QuestionCommentResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace ReplyQuestionComment {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateQuestionCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name AddCommentAgreement
   * @request POST:/v1/question/comment/{questionCommentId}/agreement
   * @secure
   * @response `200` `QuestionCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddCommentAgreement {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name RemoveCommentAgreement
   * @request DELETE:/v1/question/comment/{questionCommentId}/agreement
   * @secure
   * @response `200` `QuestionCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveCommentAgreement {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetAllProjectsByUser
   * @request GET:/v1/project
   * @secure
   * @response `200` `(ProjectsGroupedByLabVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllProjectsByUser {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @default "" */
      title?: string;
      lab?: string;
      subdomain?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectsGroupedByLabVO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name CreateProject
   * @request POST:/v1/project
   * @secure
   * @response `201` `ProjectResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateProject {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProjectDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name CreateMap
   * @request POST:/v1/project/{projectId}/map
   * @secure
   * @response `201` `MapResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateMap {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateOrUpdateMapDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MapResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name CreateMapsByTemplate
   * @request POST:/v1/project/{projectId}/map/template
   * @secure
   * @response `201` `(MapResponseDTO)[]` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateMapsByTemplate {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateMapByTemplateDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MapResponseDTO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name AddMember
   * @request POST:/v1/project/{id}/user
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddMember {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AddProjectUsersDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name AddMeToProject
   * @request POST:/v1/project/{id}/user/me
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddMeToProject {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-invite-controller
   * @name GetProjectInvite
   * @request GET:/v1/project/{id}/invite
   * @secure
   * @response `200` `ProjectInviteResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetProjectInvite {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectInviteResponseDTO;
  }

  /**
   * No description
   * @tags project-invite-controller
   * @name CreateProjectInvite
   * @request POST:/v1/project/{id}/invite
   * @secure
   * @response `201` `ProjectInviteResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateProjectInvite {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectInviteResponseDTO;
  }

  /**
   * No description
   * @tags project-invite-controller
   * @name DeleteProject1
   * @request DELETE:/v1/project/{id}/invite
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteProject1 {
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
   * @tags project-invite-controller
   * @name UpdateProjectInvite
   * @request PATCH:/v1/project/{id}/invite
   * @secure
   * @response `200` `ProjectInviteResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateProjectInvite {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProjectInviteDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectInviteResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetConnectionLinks
   * @request GET:/v1/project/{id}/connection-link
   * @secure
   * @response `200` `(ConnectionLinkResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetConnectionLinks {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ConnectionLinkResponseDTO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name CreateConnectionLink
   * @request POST:/v1/project/{id}/connection-link
   * @secure
   * @response `201` `ProjectResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateConnectionLink {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateConnectionLinkDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetJourneysByIds
   * @request POST:/v1/project/users/get-by-journey-ids
   * @secure
   * @response `200` `(ProjectMemberResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetJourneysByIds {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GetJourneyUsersDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectMemberResponseDTO[];
  }

  /**
   * No description
   * @tags project-invite-controller
   * @name AddMember1
   * @request POST:/v1/project/invite/{code}
   * @secure
   * @response `200` `ProjectInviteUserResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddMember1 {
    export type RequestParams = {
      code: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectInviteUserResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name AddCommentAgreement1
   * @request POST:/v1/monitor-point/{monitorPointId}/status/{statusId}/agreement
   * @secure
   * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace AddCommentAgreement1 {
    export type RequestParams = {
      monitorPointId: string;
      statusId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name RemoveCommentAgreement1
   * @request DELETE:/v1/monitor-point/{monitorPointId}/status/{statusId}/agreement
   * @secure
   * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveCommentAgreement1 {
    export type RequestParams = {
      monitorPointId: string;
      statusId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name CreateMonitorPointStatusComment
   * @request POST:/v1/monitor-point/{monitorPointId}/status/{monitorPointStatusId}/comments
   * @secure
   * @response `200` `MonitorPointStatusCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace CreateMonitorPointStatusComment {
    export type RequestParams = {
      monitorPointId: string;
      monitorPointStatusId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateMonitorPointStatusCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointStatusCommentResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name AnalyseMonitorPoint
   * @request POST:/v1/monitor-point/{monitorPointId}/analyze
   * @secure
   * @response `200` `MonitorPointAnalysisResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AnalyseMonitorPoint {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = MonitorPointAnalysisRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointAnalysisResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name AddCommentAgreement2
   * @request POST:/v1/monitor-point/comments/{id}/agreement
   * @secure
   * @response `200` `MonitorPointStatusCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddCommentAgreement2 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointStatusCommentResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name RemoveCommentAgreement2
   * @request DELETE:/v1/monitor-point/comments/{id}/agreement
   * @secure
   * @response `200` `MonitorPointStatusCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveCommentAgreement2 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointStatusCommentResponseDTO;
  }

  /**
   * No description
   * @tags notice-point-controller
   * @name CreateNoticePoint
   * @request POST:/v1/map/{mapId}/notice-point
   * @secure
   * @response `201` `NoticePointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateNoticePoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateNoticePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = NoticePointResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name CreateQualitativeMonitorPoint
   * @request POST:/v1/map/{mapId}/monitor-point
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace CreateQualitativeMonitorPoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateQualitativeMonitorPointRequestDTO | CreateQuantitativeMonitorPointRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name CreateEssayPoint
   * @request POST:/v1/map/{mapId}/essay-point
   * @secure
   * @response `201` `EssayPointDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateEssayPoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateEssayPointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GetAllDivergencePointsByMapId
   * @request GET:/v1/map/{mapId}/divergence-point
   * @secure
   * @response `200` `PageDivergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllDivergencePointsByMapId {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name CreateDivergencePoint
   * @request POST:/v1/map/{mapId}/divergence-point
   * @secure
   * @response `201` `DivergencePointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateDivergencePoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDivergencePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-controller
   * @name CreateConvergencePoint
   * @request POST:/v1/map/{mapId}/convergence-point
   * @secure
   * @response `201` `ConvergencePointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateConvergencePoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateConvergencePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-controller
   * @name CreateCheckpoint
   * @request POST:/v1/map/{mapId}/checkpoint
   * @secure
   * @response `201` `CheckpointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateCheckpoint {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCheckpointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name GetEssayPointResponses
   * @request GET:/v1/essay-point/{essayPointId}/responses
   * @secure
   * @response `200` `(EssayPointResponsesGroupedByParent)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetEssayPointResponses {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponsesGroupedByParent[];
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name CreateParentResponse
   * @request POST:/v1/essay-point/{essayPointId}/responses
   * @secure
   * @response `201` `EssayPointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateParentResponse {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateEssayPointResponseDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name DeleteResponses
   * @request DELETE:/v1/essay-point/{essayPointId}/responses
   * @secure
   * @response `202` `EssayPointResponseDeleteByUserResponseDTO` Accepted
   * @response `409` `void` Conflict
   */
  export namespace DeleteResponses {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDeleteByUserResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name ReplyResponse
   * @request POST:/v1/essay-point/{essayPointId}/responses/{responseId}/reply
   * @secure
   * @response `201` `EssayPointResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace ReplyResponse {
    export type RequestParams = {
      essayPointId: string;
      responseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ReplyEssayPointResponseDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name GenerateSubjectiveQuestionMaterial
   * @request POST:/v1/essay-point/material/subjective-question
   * @secure
   * @response `200` `EssayPointSubjectiveQuestionMaterialDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GenerateSubjectiveQuestionMaterial {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateEssayPointSubjectiveQuestionMaterialDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointSubjectiveQuestionMaterialDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name GenerateChallengingSituationMaterial
   * @request POST:/v1/essay-point/material/challenging-situation
   * @secure
   * @response `200` `EssayPointMaterialChallengingSituationMaterialDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GenerateChallengingSituationMaterial {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateEssayPointChallengingSituationMaterialDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointMaterialChallengingSituationMaterialDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetDebateSummary
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
   * @secure
   * @response `200` `QuestionCommentLLMSummarysResultResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetDebateSummary {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentLLMSummarysResultResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name SummaryDebate
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
   * @secure
   * @response `200` `QuestionCommentLLMSummarysResultResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace SummaryDebate {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentLLMRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentLLMSummarysResultResponseDTO;
  }

  /**
   * No description
   * @tags gpt-question-summary-controller
   * @name Get
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
   * @secure
   * @response `200` `PageGPTQuestionSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace Get {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageGPTQuestionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags gpt-question-summary-controller
   * @name Create
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
   * @secure
   * @response `201` `GPTQuestionSummaryResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace Create {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = GPTQuestionSummaryRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = GPTQuestionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetParentComments
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment
   * @secure
   * @response `200` `PageQuestionCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetParentComments {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageQuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name CreateParentComment
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment
   * @secure
   * @response `201` `QuestionCommentResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateParentComment {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateQuestionCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name CreateParentCommentWithAssistance
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}
   * @secure
   * @response `201` `QuestionCommentResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateParentCommentWithAssistance {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateQuestionCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name DryCreateParentCommentWithAssistance
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/dry
   * @secure
   * @response `200` `QuestionCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DryCreateParentCommentWithAssistance {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDryRunQuestionCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name ReplyAllQuestionCommentsWithAssistance
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/all
   * @secure
   * @response `202` `void` Accepted
   * @response `409` `void` Conflict
   */
  export namespace ReplyAllQuestionCommentsWithAssistance {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      assistantId: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      until?: string;
      /** @default false */
      force?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetDebateAnalysis
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis
   * @secure
   * @response `200` `QuestionCommentLLMAnalysisResultResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetDebateAnalysis {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentLLMAnalysisResultResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name AnalyseDebate
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis
   * @secure
   * @response `200` `QuestionCommentLLMAnalysisResultResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AnalyseDebate {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentLLMRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentLLMAnalysisResultResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name CreateAttachedLink
   * @request POST:/v1/divergence-point/{divergencePointId}/attached-link
   * @secure
   * @response `201` `AttachedLinkResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateAttachedLink {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateAttachedLinkDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AttachedLinkResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GenerateDivergencePointMaterial
   * @request POST:/v1/divergence-point/material
   * @secure
   * @response `200` `DivergencePointMaterialResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GenerateDivergencePointMaterial {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDivergencePointMaterialDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointMaterialResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name GetAll
   * @request GET:/v1/criteria
   * @secure
   * @response `200` `PageCriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAll {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
      labId?: string;
      query?: string;
      /** @default "ALL" */
      type?: "ALL" | "LAB" | "PRIVATE";
      criteriaType?: "CHALLENGING_SITUATION" | "SUBJECTIVE_QUESTION";
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name CreateCriteria
   * @request POST:/v1/criteria
   * @secure
   * @response `201` `CriteriaResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateCriteria {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCriteriaRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name GetAllCheckpointCommentsByCheckpointId
   * @request GET:/v1/checkpoint/{id}/comment
   * @secure
   * @response `200` `PageCheckpointCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllCheckpointCommentsByCheckpointId {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCheckpointCommentResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name CreateCheckpointComment
   * @request POST:/v1/checkpoint/{id}/comment
   * @secure
   * @response `201` `CheckpointCommentResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateCheckpointComment {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCheckpointCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointCommentResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name ReplyCheckpointComment
   * @request POST:/v1/checkpoint/comment/{commentId}/reply
   * @secure
   * @response `201` `CheckpointCommentResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace ReplyCheckpointComment {
    export type RequestParams = {
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCheckpointCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointCommentResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name CreateChatRoom
   * @request POST:/v1/chat-room
   * @secure
   * @response `201` `ChatRoomResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateChatRoom {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateChatRoomRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ChatRoomResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name GetAllWritingStyles1
   * @request GET:/v1/behavioral-profile
   * @secure
   * @response `200` `PageBehavioralProfileResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllWritingStyles1 {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageBehavioralProfileResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name CreateWritingStyle1
   * @request POST:/v1/behavioral-profile
   * @secure
   * @response `201` `BehavioralProfileResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateWritingStyle1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateBehavioralProfileDTO;
    export type RequestHeaders = {};
    export type ResponseBody = BehavioralProfileResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetAllAssistants
   * @request GET:/v1/assistants
   * @secure
   * @response `200` `PageAssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllAssistants {
    export type RequestParams = {};
    export type RequestQuery = {
      journeyId?: string;
      labId?: string;
      /** @default "ALL" */
      type?: "PUBLIC" | "PRIVATE" | "ALL" | "JOURNEY" | "LAB";
      /** @default false */
      simple?: boolean;
      query?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageAssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name CreateAssistant
   * @request POST:/v1/assistants
   * @secure
   * @response `201` `AssistantResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateAssistant {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = AssistantDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags applet-controller
   * @name CreateApplet
   * @request POST:/v1/applet/create
   * @secure
   * @response `201` `AppletResponseDTO` Created
   * @response `409` `void` Conflict
   */
  export namespace CreateApplet {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAppletDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AppletResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Reduce
   * @request PATCH:/v1/question/summary/{questionSummaryId}/reduce
   * @secure
   * @response `200` `QuestionSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace Reduce {
    export type RequestParams = {
      questionSummaryId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Hide
   * @request PATCH:/v1/question/summary/{questionSummaryId}/hide
   * @secure
   * @response `200` `QuestionSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace Hide {
    export type RequestParams = {
      questionSummaryId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQuestionSummaryHideDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionSummaryResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name UpdateMapItemPosition
   * @request PATCH:/v1/project/{projectId}/maps/switch-positions
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateMapItemPosition {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = MapItemPositionDTO[];
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name UpdateProjectVisibility
   * @request PATCH:/v1/project/{id}/visibility
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateProjectVisibility {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProjectVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name RemoveMember
   * @request DELETE:/v1/project/{id}/user/{userId}
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveMember {
    export type RequestParams = {
      id: string;
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name UpdateMemberRole
   * @request PATCH:/v1/project/{id}/user/{userId}
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateMemberRole {
    export type RequestParams = {
      id: string;
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ProjectRolesNewUserDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name AnswerProjectNda
   * @request PATCH:/v1/project/{id}/user/nda
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AnswerProjectNda {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AnswerProjectNdaDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name ApproveMember
   * @request PATCH:/v1/project/{id}/user/approve
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace ApproveMember {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ApproveProjectUsersDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name UpdateRequestNda
   * @request PATCH:/v1/project/{id}/request-nda
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateRequestNda {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProjectRequestNdaDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name EnableAi
   * @request PATCH:/v1/project/{id}/enable-ai
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableAi {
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
   * @tags project-controller
   * @name DisableAi
   * @request PATCH:/v1/project/{id}/disable-ai
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableAi {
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
   * @tags notice-point-controller
   * @name UpdateNoticePointVisibility
   * @request PATCH:/v1/notice-point/{noticePointId}/visibility
   * @secure
   * @response `200` `NoticePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateNoticePointVisibility {
    export type RequestParams = {
      noticePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = NoticePointResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name UpdateDivergencePointVisibility
   * @request PATCH:/v1/monitor-point/{monitorPointId}/visibility
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateDivergencePointVisibility {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name AppendStatus
   * @request PATCH:/v1/monitor-point/{monitorPointId}/status
   * @secure
   * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace AppendStatus {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody =
      | CreateQualitativeMonitorPointStatusRequestDTO
      | CreateQuantitativeMonitorPointStatusRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name UpdateEssayPointVisibility
   * @request PATCH:/v1/essay-point/{essayPointId}/visibility
   * @secure
   * @response `200` `EssayPointDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateEssayPointVisibility {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableUserEvaluationMode
   * @request PATCH:/v1/essay-point/{essayPointId}/user-evaluation-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableUserEvaluationMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DisableUserEvaluationMode
   * @request PATCH:/v1/essay-point/{essayPointId}/user-evaluation-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableUserEvaluationMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name DisagreeToResponse
   * @request PATCH:/v1/essay-point/{essayPointId}/responses/{responseId}/disagree
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DisagreeToResponse {
    export type RequestParams = {
      essayPointId: string;
      responseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name AgreeToResponse
   * @request PATCH:/v1/essay-point/{essayPointId}/responses/{responseId}/agree
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AgreeToResponse {
    export type RequestParams = {
      essayPointId: string;
      responseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name EvaluateResponse
   * @request PATCH:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}/evaluate
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace EvaluateResponse {
    export type RequestParams = {
      essayPointId: string;
      essayPointResponseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name EvaluateAllResponse
   * @request PATCH:/v1/essay-point/{essayPointId}/responses/all/evaluate
   * @secure
   * @response `202` `void` Accepted
   * @response `409` `void` Conflict
   */
  export namespace EvaluateAllResponse {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableSingleResponseMode
   * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableSingleResponseMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DisableSingleResponseMode
   * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableSingleResponseMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableIndividualMode
   * @request PATCH:/v1/essay-point/{essayPointId}/individual-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableIndividualMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DisableIndividualMode
   * @request PATCH:/v1/essay-point/{essayPointId}/individual-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableIndividualMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableIncognitoMode
   * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableIncognitoMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DisableIncognitoMode
   * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableIncognitoMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateDivergencePointVisibility1
   * @request PATCH:/v1/divergence-point/{divergencePointId}/visibility
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateDivergencePointVisibility1 {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateRequestNda1
   * @request PATCH:/v1/divergence-point/{divergencePointId}/incognito-mode
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateRequestNda1 {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDivergencePointIncognitoModeDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateApprovedStatus
   * @request PATCH:/v1/divergence-point/{divergencePointId}/approved
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateApprovedStatus {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name RemoveSharedLabId
   * @request PATCH:/v1/criteria/{id}/unshare-lab
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveSharedLabId {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      labId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name AddSharedLabId
   * @request PATCH:/v1/criteria/{id}/share-lab
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddSharedLabId {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      labId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name EnableSharedWithLabs
   * @request PATCH:/v1/criteria/{id}/enable-shared-with-labs
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableSharedWithLabs {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name DisableSharedWithLabs
   * @request PATCH:/v1/criteria/{id}/disable-shared-with-labs
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableSharedWithLabs {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CriteriaResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-controller
   * @name GetConvergencePoint
   * @request GET:/v1/convergence-point/{convergencePointId}
   * @secure
   * @response `200` `ConvergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetConvergencePoint {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-controller
   * @name DeleteConvergencePoint
   * @request DELETE:/v1/convergence-point/{convergencePointId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteConvergencePoint {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags convergence-point-controller
   * @name UpdateConvergencePoint
   * @request PATCH:/v1/convergence-point/{convergencePointId}
   * @secure
   * @response `200` `ConvergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateConvergencePoint {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateConvergencePointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-controller
   * @name UpdateConvergencePointVisibility
   * @request PATCH:/v1/convergence-point/{convergencePointId}/visibility
   * @secure
   * @response `200` `ConvergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateConvergencePointVisibility {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-controller
   * @name UpdateCheckpointVisibility
   * @request PATCH:/v1/check-point/{checkpointId}/visibility
   * @secure
   * @response `200` `CheckpointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace UpdateCheckpointVisibility {
    export type RequestParams = {
      checkpointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CheckpointResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name SummarizeChatRoomWindow
   * @request PATCH:/v1/chat-room/{id}/window/{windowId}/summarize
   * @secure
   * @response `200` `ChatWindowResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace SummarizeChatRoomWindow {
    export type RequestParams = {
      id: string;
      windowId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ChatWindowResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name OpenWindow
   * @request PATCH:/v1/chat-room/{id}/open-window
   * @secure
   * @response `202` `ChatWindowResponseDTO` Accepted
   * @response `409` `void` Conflict
   */
  export namespace OpenWindow {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ChatWindowResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name SendMessage
   * @request PATCH:/v1/chat-room/{id}/message
   * @secure
   * @response `200` `ChatWindowLastResponseResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace SendMessage {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      /** @default false */
      openWindow?: boolean;
    };
    export type RequestBody = SendMessageToChatRoomRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ChatWindowLastResponseResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name CloseRoom
   * @request PATCH:/v1/chat-room/{id}/close
   * @secure
   * @response `200` `ChatRoomResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace CloseRoom {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ChatRoomResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name RemoveSharedLabId1
   * @request PATCH:/v1/assistants/{id}/unshare-lab
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace RemoveSharedLabId1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      labId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name AddSharedLabId1
   * @request PATCH:/v1/assistants/{id}/share-lab
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace AddSharedLabId1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      labId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name EnableSharedLab
   * @request PATCH:/v1/assistants/{id}/enable-share-lab
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableSharedLab {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name EnableShareCommunity
   * @request PATCH:/v1/assistants/{id}/enable-share-community
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace EnableShareCommunity {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name DisableSharedLab
   * @request PATCH:/v1/assistants/{id}/disable-share-lab
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableSharedLab {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name DisableShareCommunity
   * @request PATCH:/v1/assistants/{id}/disable-share-community
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DisableShareCommunity {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name ListOfTheMostInfluentialUsers
   * @request GET:/v1/project/{projectId}/influential-users
   * @secure
   * @response `200` `(AuthorScoreDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace ListOfTheMostInfluentialUsers {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {
      map: string[];
      divergencePoint: string[];
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AuthorScoreDTO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetProjectUsers
   * @request GET:/v1/project/{id}/users/internal
   * @secure
   * @response `200` `(ProjectMemberResponseInternalDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetProjectUsers {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectMemberResponseInternalDTO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name GetUsersInteractions
   * @request GET:/v1/project/{id}/user-engagement
   * @secure
   * @response `200` `(ProjectMemberStatisticsVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetUsersInteractions {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectMemberStatisticsVO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetProjectStatistics
   * @request GET:/v1/project/{id}/statistics
   * @secure
   * @response `200` `ProjectStatisticsVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetProjectStatistics {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectStatisticsVO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetCommentEngagementByMap
   * @request GET:/v1/project/{id}/map-engagement
   * @secure
   * @response `200` `(MapStatisticsVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCommentEngagementByMap {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MapStatisticsVO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetCommentEngagementByContent
   * @request GET:/v1/project/{id}/divergence-point-engagement
   * @secure
   * @response `200` `(CommentEngagementByDivergencePointVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCommentEngagementByContent {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CommentEngagementByDivergencePointVO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name GetUserProjectParticipation
   * @request GET:/v1/project/user/{userId}/participation
   * @secure
   * @response `200` `(ProjectParticipationResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetUserProjectParticipation {
    export type RequestParams = {
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectParticipationResponseDTO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name GetMeProjectParticipation
   * @request GET:/v1/project/user/me/participation
   * @secure
   * @response `200` `(ProjectParticipationResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetMeProjectParticipation {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectParticipationResponseDTO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name Enrollment
   * @request GET:/v1/project/user/me/enroll
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace Enrollment {
    export type RequestParams = {};
    export type RequestQuery = {
      accountId: string;
      payload: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetSummaryProjectsByUser
   * @request GET:/v1/project/summary
   * @secure
   * @response `200` `PageProjectSummaryDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetSummaryProjectsByUser {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      visibility?: "PRIVATE" | "PUBLIC";
      projectRoles?: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
      subdomain?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageProjectSummaryDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetReportSummaryProjectsByUser
   * @request GET:/v1/project/summary/report
   * @secure
   * @response `200` `(ProjectSummaryReportVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetReportSummaryProjectsByUser {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectSummaryReportVO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetLabsWithProjects
   * @request GET:/v1/project/lab
   * @secure
   * @response `200` `(LabResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetLabsWithProjects {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LabResponseDTO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetAllProjectsExplore
   * @request GET:/v1/project/explore
   * @secure
   * @response `200` `PageProjectExploreDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllProjectsExplore {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      free?: boolean;
      userId?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageProjectExploreDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name GetDivergencePointById
   * @request GET:/v1/monitor-point/{monitorPointId}
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace GetDivergencePointById {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name DeleteMonitorPointById
   * @request DELETE:/v1/monitor-point/{monitorPointId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteMonitorPointById {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name GetStatus
   * @request GET:/v1/monitor-point/{monitorPointId}/status/{statusId}
   * @secure
   * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
   * @response `409` `void` Conflict
   */
  export namespace GetStatus {
    export type RequestParams = {
      monitorPointId: string;
      statusId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name DeleteStatus
   * @request DELETE:/v1/monitor-point/{monitorPointId}/status/{statusId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteStatus {
    export type RequestParams = {
      monitorPointId: string;
      statusId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name GetStatusCommentsGroupedByStatus
   * @request GET:/v1/monitor-point/{monitorPointId}/comments
   * @secure
   * @response `200` `(MonitorPointStatusCommentGroupedByStatus)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetStatusCommentsGroupedByStatus {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointStatusCommentGroupedByStatus[];
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name GetComment
   * @request GET:/v1/monitor-point/{monitorPointId}/comments/{commentId}
   * @secure
   * @response `200` `MonitorPointStatusCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetComment {
    export type RequestParams = {
      monitorPointId: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MonitorPointStatusCommentResponseDTO;
  }

  /**
   * No description
   * @tags account-plan-usage-controller
   * @name GetPlanUsage
   * @request GET:/v1/me/plan-usage
   * @secure
   * @response `200` `AccountPlanUsageSummaryResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetPlanUsage {
    export type RequestParams = {};
    export type RequestQuery = {
      includeSharingMembers?: boolean;
      includeParticipation?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountPlanUsageSummaryResponseDTO;
  }

  /**
   * No description
   * @tags account-plan-usage-controller
   * @name GetPlanUsageParticipation
   * @request GET:/v1/me/plan-usage/sharing/participation/{accountSharingUserId}
   * @secure
   * @response `200` `AccountPlanUsageVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetPlanUsageParticipation {
    export type RequestParams = {
      accountSharingUserId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountPlanUsageVO;
  }

  /**
   * No description
   * @tags account-plan-usage-controller
   * @name GetPlanUsageByLabs
   * @request GET:/v1/me/plan-usage/lab
   * @secure
   * @response `200` `(AccountPlanUsageLabsVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetPlanUsageByLabs {
    export type RequestParams = {};
    export type RequestQuery = {
      includeParticipation?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountPlanUsageLabsVO[];
  }

  /**
   * No description
   * @tags map-controller
   * @name GetMapWordCloud
   * @request GET:/v1/map/{id}/word-cloud
   * @secure
   * @response `200` `WordCloudResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetMapWordCloud {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WordCloudResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name GetMapStatistics
   * @request GET:/v1/map/{id}/statistics
   * @secure
   * @response `200` `MapStatisticsVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetMapStatistics {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MapStatisticsVO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetLabsWithProjectsByLabId
   * @request GET:/v1/lab/{labOwnerId}/projects
   * @secure
   * @response `200` `PageLabStatisticsVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetLabsWithProjectsByLabId {
    export type RequestParams = {
      labOwnerId: string;
    };
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageLabStatisticsVO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetLabsWithProjectsByLabIdAndUserId
   * @request GET:/v1/lab/{labOwnerId}/projects/user/{userId}
   * @secure
   * @response `200` `PageProjectViewVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetLabsWithProjectsByLabIdAndUserId {
    export type RequestParams = {
      labOwnerId: string;
      userId: string;
    };
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      subdomain?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageProjectViewVO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetProjectsBySubdomain
   * @request GET:/v1/lab/subdomain/projects
   * @secure
   * @response `200` `PageLabStatisticsVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetProjectsBySubdomain {
    export type RequestParams = {};
    export type RequestQuery = {
      subdomain: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageLabStatisticsVO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetSharedLabsWithMe
   * @request GET:/v1/lab/shared
   * @secure
   * @response `200` `PageLabRolesCountDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetSharedLabsWithMe {
    export type RequestParams = {};
    export type RequestQuery = {
      labName?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageLabRolesCountDTO;
  }

  /**
   * No description
   * @tags lab-controller
   * @name GetLabsWithProjects1
   * @request GET:/v1/lab/projects
   * @secure
   * @response `200` `PageLabStatisticsVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetLabsWithProjects1 {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      subdomain?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageLabStatisticsVO;
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name FindAll
   * @request GET:/v1/journey/summary
   * @secure
   * @response `200` `PageJourneySummaryDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace FindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      q?: string;
      /** @default false */
      onlyMentors?: boolean;
      subdomain?: string;
      page: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageJourneySummaryDTO;
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name FindById
   * @request GET:/v1/journey/summary/{id}
   * @secure
   * @response `200` `JourneySummaryDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace FindById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      /** @default false */
      onlyMentors?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneySummaryDTO;
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name GetJourneySummaryPeople
   * @request GET:/v1/journey/summary/{id}/people
   * @secure
   * @response `200` `(JourneySummaryMemberDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetJourneySummaryPeople {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      mapId?: string;
      /** @default false */
      withMetrics?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneySummaryMemberDTO[];
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name GetJourneySummaryMentors
   * @request GET:/v1/journey/summary/{id}/mentors
   * @secure
   * @response `200` `(JourneySummaryMemberDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetJourneySummaryMentors {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      mapId?: string;
      /** @default false */
      withMetrics?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneySummaryMemberDTO[];
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name GetJourneySummaryActivePeople
   * @request GET:/v1/journey/summary/{id}/active-people
   * @secure
   * @response `200` `(JourneySummaryMemberDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetJourneySummaryActivePeople {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      mapId?: string;
      /** @default false */
      withMetrics?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneySummaryMemberDTO[];
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name GetEssayPoint
   * @request GET:/v1/essay-point/{essayPointId}
   * @secure
   * @response `200` `EssayPointDetailDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetEssayPoint {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointDetailDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DeleteEssayPoint
   * @request DELETE:/v1/essay-point/{essayPointId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteEssayPoint {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name GetEssayPointResponse
   * @request GET:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetEssayPointResponse {
    export type RequestParams = {
      essayPointId: string;
      essayPointResponseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name DeleteResponse
   * @request DELETE:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
   * @secure
   * @response `202` `void` Accepted
   * @response `409` `void` Conflict
   */
  export namespace DeleteResponse {
    export type RequestParams = {
      essayPointId: string;
      essayPointResponseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name CountResponses
   * @request GET:/v1/essay-point/{essayPointId}/responses/count
   * @secure
   * @response `200` `UserEssayPointCountResponsesVO` OK
   * @response `409` `void` Conflict
   */
  export namespace CountResponses {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserEssayPointCountResponsesVO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GetDivergencePointById1
   * @request GET:/v1/divergence-point/{divergencePointId}
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetDivergencePointById1 {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name DeleteDivergencePointById
   * @request DELETE:/v1/divergence-point/{divergencePointId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteDivergencePointById {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GetQuestionsDivergencePointById
   * @request GET:/v1/divergence-point/{divergencePointId}/question
   * @secure
   * @response `200` `DivergencePointQuestionResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetQuestionsDivergencePointById {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointQuestionResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetContentComments
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/content
   * @secure
   * @response `200` `QuestionCommentContentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetContentComments {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentContentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetCommentsByQuestionIdGroupedByQuestionReport
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/report
   * @secure
   * @response `200` `CommentsByQuestionVO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCommentsByQuestionIdGroupedByQuestionReport {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CommentsByQuestionVO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name CountAllQuestionCommentsWithAssistantComment
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/all/count
   * @secure
   * @response `202` `CountResponsesWithoutAssistantCommentDTO` Accepted
   * @response `409` `void` Conflict
   */
  export namespace CountAllQuestionCommentsWithAssistantComment {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      assistantId: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      until?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CountResponsesWithoutAssistantCommentDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetQuestionCountComments
   * @request GET:/v1/divergence-point/{divergencePointId}/question/comment/count
   * @secure
   * @response `200` `(QuestionItemDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetQuestionCountComments {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionItemDTO[];
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetCommentsGroupedByQuestionReport
   * @request GET:/v1/divergence-point/{divergencePointId}/comment/report
   * @secure
   * @response `200` `(CommentsGroupedByQuestionVO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCommentsGroupedByQuestionReport {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CommentsGroupedByQuestionVO[];
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name HasCommentContributionOnContent
   * @request GET:/v1/divergence-point/{divergencePointId}/comment/contribution
   * @secure
   * @response `200` `DivergencePointCommentContributionResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace HasCommentContributionOnContent {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointCommentContributionResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name GetSubjectiveQuestionCriteria
   * @request GET:/v1/criteria/default/subjective-question
   * @secure
   * @response `200` `PageCriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetSubjectiveQuestionCriteria {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCriteriaResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name GetChallengingSituationCriteria
   * @request GET:/v1/criteria/default/challenging-situation
   * @secure
   * @response `200` `PageCriteriaResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetChallengingSituationCriteria {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCriteriaResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-answer-controller
   * @name GetConvergencePointAnswer
   * @request GET:/v1/convergence-point/{convergencePointId}/answer/me
   * @secure
   * @response `200` `ConvergencePointAnswerResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetConvergencePointAnswer {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name GetAllReplyCheckpointCommentsByParentId
   * @request GET:/v1/checkpoint/comment/{parentId}/reply
   * @secure
   * @response `200` `PageCheckpointCommentResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllReplyCheckpointCommentsByParentId {
    export type RequestParams = {
      parentId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCheckpointCommentResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name GetChatRoom
   * @request GET:/v1/chat-room/{id}
   * @secure
   * @response `200` `ChatRoomResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetChatRoom {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ChatRoomResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name GetCurrentWindow
   * @request GET:/v1/chat-room/{id}/current-window
   * @secure
   * @response `200` `ChatWindowResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetCurrentWindow {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ChatWindowResponseDTO;
  }

  /**
   * No description
   * @tags chat-room-controller
   * @name CheckChatUsage
   * @request GET:/v1/chat-room/usage/me/free-chat-availability
   * @secure
   * @response `200` `boolean` OK
   * @response `409` `void` Conflict
   */
  export namespace CheckChatUsage {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @format date */
      day?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = boolean;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetWritingStyles
   * @request GET:/v1/assistants/writing-styles
   * @secure
   * @response `200` `(WritingStylesResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetWritingStyles {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WritingStylesResponseDTO[];
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetBehavioralProfile
   * @request GET:/v1/assistants/behavioral-profile
   * @secure
   * @response `200` `(BehavioralProfileResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetBehavioralProfile {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BehavioralProfileResponseDTO[];
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetAllAssistantsById
   * @request GET:/v1/assistants/author/{authorId}
   * @secure
   * @response `200` `(AssistantResponseDTO)[]` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAllAssistantsById {
    export type RequestParams = {
      authorId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO[];
  }

  /**
   * No description
   * @tags applet-controller
   * @name GetAll1
   * @request GET:/v1/applet
   * @secure
   * @response `200` `PageAppletResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace GetAll1 {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
      title?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageAppletResponseDTO;
  }

  /**
   * No description
   * @tags gpt-question-summary-controller
   * @name Delete1
   * @request DELETE:/v1/question/gptsummary/{questionSummaryId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace Delete1 {
    export type RequestParams = {
      questionSummaryId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name DeleteQuestionComment
   * @request DELETE:/v1/question/comment/{questionCommentId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteQuestionComment {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name DisapproveMember
   * @request DELETE:/v1/project/{id}/user/disapprove
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `409` `void` Conflict
   */
  export namespace DisapproveMember {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DisapproveProjectUsersDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name RemoveConnectionLink
   * @request DELETE:/v1/project/{id}/connection-link/{connectionLinkId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace RemoveConnectionLink {
    export type RequestParams = {
      id: string;
      connectionLinkId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags monitor-point-status-comment-controller
   * @name DeleteComment
   * @request DELETE:/v1/monitor-point/comments/{id}
   * @secure
   * @response `200` `void` OK
   * @response `409` `void` Conflict
   */
  export namespace DeleteComment {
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
   * @tags question-comment-controller
   * @name DeleteDebateSummary
   * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary/{id}
   * @secure
   * @response `202` `void` Accepted
   * @response `409` `void` Conflict
   */
  export namespace DeleteDebateSummary {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name DeleteDebateAnalysis
   * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis/{id}
   * @secure
   * @response `202` `void` Accepted
   * @response `409` `void` Conflict
   */
  export namespace DeleteDebateAnalysis {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name DeleteAttachedLink
   * @request DELETE:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteAttachedLink {
    export type RequestParams = {
      divergencePointId: string;
      attachedLinkId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name DeleteCheckpointCommentById
   * @request DELETE:/v1/checkpoint/comment/{commentId}
   * @secure
   * @response `204` `void` No Content
   * @response `409` `void` Conflict
   */
  export namespace DeleteCheckpointCommentById {
    export type RequestParams = {
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}

export namespace Gpt {
  /**
   * No description
   * @tags gpt-controller
   * @name Generate
   * @request POST:/gpt/learn
   * @secure
   * @response `200` `ChatCompletion` OK
   * @response `409` `void` Conflict
   */
  export namespace Generate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GptLearnDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ChatCompletion;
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
  public baseUrl: string = "https://api.strateegia.digital/projects";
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
 * @title Strateegia Projects - Api Documentation
 * @version 2.9.4
 * @license
 * @baseUrl https://api.strateegia.digital/projects
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to projects of the strateegia.digital platform
 */
export class Projects<SecurityDataType extends unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

  v1 = {
    /**
     * No description
     *
     * @tags writing-style-controller
     * @name GetById
     * @request GET:/v1/writing-styles/{id}
     * @secure
     * @response `200` `WritingStylesResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getById: (id: string, params: RequestParams = {}) =>
      this.http.request<WritingStylesResponseDTO, void>({
        path: `/v1/writing-styles/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writing-style-controller
     * @name UpdateWritingStyle
     * @request PUT:/v1/writing-styles/{id}
     * @secure
     * @response `200` `WritingStylesResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateWritingStyle: (id: string, data: UpdateWritingStyleDTO, params: RequestParams = {}) =>
      this.http.request<WritingStylesResponseDTO, void>({
        path: `/v1/writing-styles/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-summary-controller
     * @name Edit
     * @request PUT:/v1/question/summary/{questionSummaryId}
     * @secure
     * @response `200` `QuestionSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    edit: (questionSummaryId: string, data: UpdateQuestionSummaryDTO, params: RequestParams = {}) =>
      this.http.request<QuestionSummaryResponseDTO, void>({
        path: `/v1/question/summary/${questionSummaryId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-summary-controller
     * @name Delete
     * @request DELETE:/v1/question/summary/{questionSummaryId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    delete: (questionSummaryId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/question/summary/${questionSummaryId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetProjectById
     * @request GET:/v1/project/{id}
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getProjectById: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name UpdateProjectInfo
     * @request PUT:/v1/project/{id}
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateProjectInfo: (id: string, data: UpdateProjectDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name DeleteProject
     * @request DELETE:/v1/project/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteProject: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/project/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags notice-point-controller
     * @name GetNoticePointById
     * @request GET:/v1/notice-point/{id}
     * @secure
     * @response `200` `NoticePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getNoticePointById: (id: string, params: RequestParams = {}) =>
      this.http.request<NoticePointResponseDTO, void>({
        path: `/v1/notice-point/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags notice-point-controller
     * @name UpdateNoticePoint
     * @request PUT:/v1/notice-point/{id}
     * @secure
     * @response `200` `NoticePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateNoticePoint: (id: string, data: UpdateNoticePointDTO, params: RequestParams = {}) =>
      this.http.request<NoticePointResponseDTO, void>({
        path: `/v1/notice-point/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags notice-point-controller
     * @name DeleteNoticePoint
     * @request DELETE:/v1/notice-point/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteNoticePoint: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/notice-point/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name GetMapById
     * @request GET:/v1/map/{id}
     * @secure
     * @response `200` `MapResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getMapById: (id: string, params: RequestParams = {}) =>
      this.http.request<MapResponseDTO, void>({
        path: `/v1/map/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name UpdateMap
     * @request PUT:/v1/map/{id}
     * @secure
     * @response `200` `MapResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateMap: (id: string, data: CreateOrUpdateMapDTO, params: RequestParams = {}) =>
      this.http.request<MapResponseDTO, void>({
        path: `/v1/map/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name DeleteMap
     * @request DELETE:/v1/map/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteMap: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/map/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name GetCriteriaById
     * @request GET:/v1/criteria/{id}
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getCriteriaById: (id: string, params: RequestParams = {}) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name UpdateCriteria
     * @request PUT:/v1/criteria/{id}
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateCriteria: (id: string, data: CreateCriteriaRequestDTO, params: RequestParams = {}) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name DeleteCriteriaById
     * @request DELETE:/v1/criteria/{id}
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    deleteCriteriaById: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/criteria/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name CloseConvergencePoint
     * @request PUT:/v1/convergence-point/{convergencePointId}/close
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    closeConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/convergence-point/${convergencePointId}/close`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-answer-controller
     * @name UpdateConvergencePointAnswer
     * @request PUT:/v1/convergence-point/{convergencePointId}/answer
     * @secure
     * @response `200` `ConvergencePointAnswerResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateConvergencePointAnswer: (
      convergencePointId: string,
      data: AnswerConvergencePointDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}/answer`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-answer-controller
     * @name AnswerConvergencePoint
     * @request POST:/v1/convergence-point/{convergencePointId}/answer
     * @secure
     * @response `201` `ConvergencePointAnswerResponseDTO` Created
     * @response `409` `void` Conflict
     */
    answerConvergencePoint: (convergencePointId: string, data: AnswerConvergencePointDTO, params: RequestParams = {}) =>
      this.http.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}/answer`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name GetCheckpointById
     * @request GET:/v1/checkpoint/{id}
     * @secure
     * @response `200` `CheckpointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getCheckpointById: (id: string, params: RequestParams = {}) =>
      this.http.request<CheckpointResponseDTO, void>({
        path: `/v1/checkpoint/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name UpdateCheckpoint
     * @request PUT:/v1/checkpoint/{id}
     * @secure
     * @response `200` `CheckpointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateCheckpoint: (id: string, data: UpdateCheckpointDTO, params: RequestParams = {}) =>
      this.http.request<CheckpointResponseDTO, void>({
        path: `/v1/checkpoint/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name DeleteCheckpointById
     * @request DELETE:/v1/checkpoint/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteCheckpointById: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/checkpoint/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name CloseCheckpointById
     * @request PUT:/v1/checkpoint/{id}/close
     * @secure
     * @response `200` `CheckpointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    closeCheckpointById: (id: string, params: RequestParams = {}) =>
      this.http.request<CheckpointResponseDTO, void>({
        path: `/v1/checkpoint/${id}/close`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags behavioral-profile-controller
     * @name GetById1
     * @request GET:/v1/behavioral-profile/{id}
     * @secure
     * @response `200` `BehavioralProfileResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getById1: (id: string, params: RequestParams = {}) =>
      this.http.request<BehavioralProfileResponseDTO, void>({
        path: `/v1/behavioral-profile/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags behavioral-profile-controller
     * @name UpdateWritingStyle1
     * @request PUT:/v1/behavioral-profile/{id}
     * @secure
     * @response `200` `BehavioralProfileResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateWritingStyle1: (id: string, data: UpdateBehavioralProfileDTO, params: RequestParams = {}) =>
      this.http.request<BehavioralProfileResponseDTO, void>({
        path: `/v1/behavioral-profile/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetById2
     * @request GET:/v1/assistants/{id}
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getById2: (id: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name UpdateAssistant
     * @request PUT:/v1/assistants/{id}
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateAssistant: (id: string, data: AssistantDTO, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name DeleteById
     * @request DELETE:/v1/assistants/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteById: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/assistants/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags applet-controller
     * @name UpdateApplet
     * @request PUT:/v1/applet/{id}
     * @secure
     * @response `200` `AppletResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateApplet: (id: string, data: UpdateAppletDTO, params: RequestParams = {}) =>
      this.http.request<AppletResponseDTO, void>({
        path: `/v1/applet/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags applet-controller
     * @name DeleteApplet
     * @request DELETE:/v1/applet/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteApplet: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/applet/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writing-style-controller
     * @name GetAllWritingStyles
     * @request GET:/v1/writing-styles
     * @secure
     * @response `200` `PageWritingStylesResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllWritingStyles: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageWritingStylesResponseDTO, void>({
        path: `/v1/writing-styles`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writing-style-controller
     * @name CreateWritingStyle
     * @request POST:/v1/writing-styles
     * @secure
     * @response `201` `WritingStylesResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createWritingStyle: (data: CreateWritingStyleDTO, params: RequestParams = {}) =>
      this.http.request<WritingStylesResponseDTO, void>({
        path: `/v1/writing-styles`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetReplyComments
     * @request GET:/v1/question/comment/{questionCommentId}/reply
     * @secure
     * @response `200` `PageQuestionCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getReplyComments: (
      questionCommentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageQuestionCommentResponseDTO, void>({
        path: `/v1/question/comment/${questionCommentId}/reply`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name ReplyQuestionComment
     * @request POST:/v1/question/comment/{questionCommentId}/reply
     * @secure
     * @response `201` `QuestionCommentResponseDTO` Created
     * @response `409` `void` Conflict
     */
    replyQuestionComment: (questionCommentId: string, data: CreateQuestionCommentDTO, params: RequestParams = {}) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/question/comment/${questionCommentId}/reply`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name AddCommentAgreement
     * @request POST:/v1/question/comment/{questionCommentId}/agreement
     * @secure
     * @response `200` `QuestionCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addCommentAgreement: (questionCommentId: string, params: RequestParams = {}) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/question/comment/${questionCommentId}/agreement`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name RemoveCommentAgreement
     * @request DELETE:/v1/question/comment/{questionCommentId}/agreement
     * @secure
     * @response `200` `QuestionCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    removeCommentAgreement: (questionCommentId: string, params: RequestParams = {}) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/question/comment/${questionCommentId}/agreement`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetAllProjectsByUser
     * @request GET:/v1/project
     * @secure
     * @response `200` `(ProjectsGroupedByLabVO)[]` OK
     * @response `409` `void` Conflict
     */
    getAllProjectsByUser: (
      query: {
        /** @default "" */
        title?: string;
        lab?: string;
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<ProjectsGroupedByLabVO[], void>({
        path: `/v1/project`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name CreateProject
     * @request POST:/v1/project
     * @secure
     * @response `201` `ProjectResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createProject: (data: CreateProjectDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name CreateMap
     * @request POST:/v1/project/{projectId}/map
     * @secure
     * @response `201` `MapResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createMap: (projectId: string, data: CreateOrUpdateMapDTO, params: RequestParams = {}) =>
      this.http.request<MapResponseDTO, void>({
        path: `/v1/project/${projectId}/map`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name CreateMapsByTemplate
     * @request POST:/v1/project/{projectId}/map/template
     * @secure
     * @response `201` `(MapResponseDTO)[]` Created
     * @response `409` `void` Conflict
     */
    createMapsByTemplate: (projectId: string, data: CreateMapByTemplateDTO, params: RequestParams = {}) =>
      this.http.request<MapResponseDTO[], void>({
        path: `/v1/project/${projectId}/map/template`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name AddMember
     * @request POST:/v1/project/{id}/user
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addMember: (id: string, data: AddProjectUsersDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name AddMeToProject
     * @request POST:/v1/project/{id}/user/me
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addMeToProject: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/me`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-invite-controller
     * @name GetProjectInvite
     * @request GET:/v1/project/{id}/invite
     * @secure
     * @response `200` `ProjectInviteResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getProjectInvite: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectInviteResponseDTO, void>({
        path: `/v1/project/${id}/invite`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-invite-controller
     * @name CreateProjectInvite
     * @request POST:/v1/project/{id}/invite
     * @secure
     * @response `201` `ProjectInviteResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createProjectInvite: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectInviteResponseDTO, void>({
        path: `/v1/project/${id}/invite`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-invite-controller
     * @name DeleteProject1
     * @request DELETE:/v1/project/{id}/invite
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteProject1: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/project/${id}/invite`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-invite-controller
     * @name UpdateProjectInvite
     * @request PATCH:/v1/project/{id}/invite
     * @secure
     * @response `200` `ProjectInviteResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateProjectInvite: (id: string, data: UpdateProjectInviteDTO, params: RequestParams = {}) =>
      this.http.request<ProjectInviteResponseDTO, void>({
        path: `/v1/project/${id}/invite`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetConnectionLinks
     * @request GET:/v1/project/{id}/connection-link
     * @secure
     * @response `200` `(ConnectionLinkResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getConnectionLinks: (id: string, params: RequestParams = {}) =>
      this.http.request<ConnectionLinkResponseDTO[], void>({
        path: `/v1/project/${id}/connection-link`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name CreateConnectionLink
     * @request POST:/v1/project/{id}/connection-link
     * @secure
     * @response `201` `ProjectResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createConnectionLink: (id: string, data: CreateConnectionLinkDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/connection-link`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetJourneysByIds
     * @request POST:/v1/project/users/get-by-journey-ids
     * @secure
     * @response `200` `(ProjectMemberResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getJourneysByIds: (data: GetJourneyUsersDTO, params: RequestParams = {}) =>
      this.http.request<ProjectMemberResponseDTO[], void>({
        path: `/v1/project/users/get-by-journey-ids`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-invite-controller
     * @name AddMember1
     * @request POST:/v1/project/invite/{code}
     * @secure
     * @response `200` `ProjectInviteUserResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addMember1: (code: string, params: RequestParams = {}) =>
      this.http.request<ProjectInviteUserResponseDTO, void>({
        path: `/v1/project/invite/${code}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name AddCommentAgreement1
     * @request POST:/v1/monitor-point/{monitorPointId}/status/{statusId}/agreement
     * @secure
     * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    addCommentAgreement1: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.http.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/status/${statusId}/agreement`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name RemoveCommentAgreement1
     * @request DELETE:/v1/monitor-point/{monitorPointId}/status/{statusId}/agreement
     * @secure
     * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    removeCommentAgreement1: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.http.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/status/${statusId}/agreement`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name CreateMonitorPointStatusComment
     * @request POST:/v1/monitor-point/{monitorPointId}/status/{monitorPointStatusId}/comments
     * @secure
     * @response `200` `MonitorPointStatusCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    createMonitorPointStatusComment: (
      monitorPointId: string,
      monitorPointStatusId: string,
      data: CreateMonitorPointStatusCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<MonitorPointStatusCommentResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/status/${monitorPointStatusId}/comments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name AnalyseMonitorPoint
     * @request POST:/v1/monitor-point/{monitorPointId}/analyze
     * @secure
     * @response `200` `MonitorPointAnalysisResponseDTO` OK
     * @response `409` `void` Conflict
     */
    analyseMonitorPoint: (monitorPointId: string, data: MonitorPointAnalysisRequestDTO, params: RequestParams = {}) =>
      this.http.request<MonitorPointAnalysisResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/analyze`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name AddCommentAgreement2
     * @request POST:/v1/monitor-point/comments/{id}/agreement
     * @secure
     * @response `200` `MonitorPointStatusCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addCommentAgreement2: (id: string, params: RequestParams = {}) =>
      this.http.request<MonitorPointStatusCommentResponseDTO, void>({
        path: `/v1/monitor-point/comments/${id}/agreement`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name RemoveCommentAgreement2
     * @request DELETE:/v1/monitor-point/comments/{id}/agreement
     * @secure
     * @response `200` `MonitorPointStatusCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    removeCommentAgreement2: (id: string, params: RequestParams = {}) =>
      this.http.request<MonitorPointStatusCommentResponseDTO, void>({
        path: `/v1/monitor-point/comments/${id}/agreement`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags notice-point-controller
     * @name CreateNoticePoint
     * @request POST:/v1/map/{mapId}/notice-point
     * @secure
     * @response `201` `NoticePointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createNoticePoint: (mapId: string, data: CreateNoticePointDTO, params: RequestParams = {}) =>
      this.http.request<NoticePointResponseDTO, void>({
        path: `/v1/map/${mapId}/notice-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name CreateQualitativeMonitorPoint
     * @request POST:/v1/map/{mapId}/monitor-point
     * @secure
     * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    createQualitativeMonitorPoint: (
      mapId: string,
      data: CreateQualitativeMonitorPointRequestDTO | CreateQuantitativeMonitorPointRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
        path: `/v1/map/${mapId}/monitor-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name CreateEssayPoint
     * @request POST:/v1/map/{mapId}/essay-point
     * @secure
     * @response `201` `EssayPointDTO` Created
     * @response `409` `void` Conflict
     */
    createEssayPoint: (mapId: string, data: CreateEssayPointDTO, params: RequestParams = {}) =>
      this.http.request<EssayPointDTO, void>({
        path: `/v1/map/${mapId}/essay-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name GetAllDivergencePointsByMapId
     * @request GET:/v1/map/{mapId}/divergence-point
     * @secure
     * @response `200` `PageDivergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllDivergencePointsByMapId: (
      mapId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageDivergencePointResponseDTO, void>({
        path: `/v1/map/${mapId}/divergence-point`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name CreateDivergencePoint
     * @request POST:/v1/map/{mapId}/divergence-point
     * @secure
     * @response `201` `DivergencePointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createDivergencePoint: (mapId: string, data: CreateDivergencePointDTO, params: RequestParams = {}) =>
      this.http.request<DivergencePointResponseDTO, void>({
        path: `/v1/map/${mapId}/divergence-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name CreateConvergencePoint
     * @request POST:/v1/map/{mapId}/convergence-point
     * @secure
     * @response `201` `ConvergencePointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createConvergencePoint: (mapId: string, data: CreateConvergencePointDTO, params: RequestParams = {}) =>
      this.http.request<ConvergencePointResponseDTO, void>({
        path: `/v1/map/${mapId}/convergence-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name CreateCheckpoint
     * @request POST:/v1/map/{mapId}/checkpoint
     * @secure
     * @response `201` `CheckpointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createCheckpoint: (mapId: string, data: CreateCheckpointDTO, params: RequestParams = {}) =>
      this.http.request<CheckpointResponseDTO, void>({
        path: `/v1/map/${mapId}/checkpoint`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name GetEssayPointResponses
     * @request GET:/v1/essay-point/{essayPointId}/responses
     * @secure
     * @response `200` `(EssayPointResponsesGroupedByParent)[]` OK
     * @response `409` `void` Conflict
     */
    getEssayPointResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponsesGroupedByParent[], void>({
        path: `/v1/essay-point/${essayPointId}/responses`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name CreateParentResponse
     * @request POST:/v1/essay-point/{essayPointId}/responses
     * @secure
     * @response `201` `EssayPointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createParentResponse: (essayPointId: string, data: CreateEssayPointResponseDTO, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name DeleteResponses
     * @request DELETE:/v1/essay-point/{essayPointId}/responses
     * @secure
     * @response `202` `EssayPointResponseDeleteByUserResponseDTO` Accepted
     * @response `409` `void` Conflict
     */
    deleteResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDeleteByUserResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name ReplyResponse
     * @request POST:/v1/essay-point/{essayPointId}/responses/{responseId}/reply
     * @secure
     * @response `201` `EssayPointResponseDTO` Created
     * @response `409` `void` Conflict
     */
    replyResponse: (
      essayPointId: string,
      responseId: string,
      data: ReplyEssayPointResponseDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${responseId}/reply`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name GenerateSubjectiveQuestionMaterial
     * @request POST:/v1/essay-point/material/subjective-question
     * @secure
     * @response `200` `EssayPointSubjectiveQuestionMaterialDTO` OK
     * @response `409` `void` Conflict
     */
    generateSubjectiveQuestionMaterial: (
      data: CreateEssayPointSubjectiveQuestionMaterialDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<EssayPointSubjectiveQuestionMaterialDTO, void>({
        path: `/v1/essay-point/material/subjective-question`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name GenerateChallengingSituationMaterial
     * @request POST:/v1/essay-point/material/challenging-situation
     * @secure
     * @response `200` `EssayPointMaterialChallengingSituationMaterialDTO` OK
     * @response `409` `void` Conflict
     */
    generateChallengingSituationMaterial: (
      data: CreateEssayPointChallengingSituationMaterialDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<EssayPointMaterialChallengingSituationMaterialDTO, void>({
        path: `/v1/essay-point/material/challenging-situation`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetDebateSummary
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
     * @secure
     * @response `200` `QuestionCommentLLMSummarysResultResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getDebateSummary: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.http.request<QuestionCommentLLMSummarysResultResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/summary`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name SummaryDebate
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
     * @secure
     * @response `200` `QuestionCommentLLMSummarysResultResponseDTO` OK
     * @response `409` `void` Conflict
     */
    summaryDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QuestionCommentLLMSummarysResultResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/summary`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags gpt-question-summary-controller
     * @name Get
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
     * @secure
     * @response `200` `PageGPTQuestionSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    get: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageGPTQuestionSummaryResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/gptsummary`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags gpt-question-summary-controller
     * @name Create
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
     * @secure
     * @response `201` `GPTQuestionSummaryResponseDTO` Created
     * @response `409` `void` Conflict
     */
    create: (
      divergencePointId: string,
      questionId: string,
      data: GPTQuestionSummaryRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<GPTQuestionSummaryResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/gptsummary`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetParentComments
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment
     * @secure
     * @response `200` `PageQuestionCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getParentComments: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageQuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name CreateParentComment
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment
     * @secure
     * @response `201` `QuestionCommentResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createParentComment: (
      divergencePointId: string,
      questionId: string,
      data: CreateQuestionCommentDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name CreateParentCommentWithAssistance
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}
     * @secure
     * @response `201` `QuestionCommentResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: CreateQuestionCommentDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/assisted/${assistantId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name DryCreateParentCommentWithAssistance
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/dry
     * @secure
     * @response `200` `QuestionCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    dryCreateParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: CreateDryRunQuestionCommentDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/assisted/${assistantId}/dry`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name ReplyAllQuestionCommentsWithAssistance
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/all
     * @secure
     * @response `202` `void` Accepted
     * @response `409` `void` Conflict
     */
    replyAllQuestionCommentsWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      query?: {
        /** @format date-time */
        until?: string;
        /** @default false */
        force?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/assisted/${assistantId}/all`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetDebateAnalysis
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis
     * @secure
     * @response `200` `QuestionCommentLLMAnalysisResultResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getDebateAnalysis: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.http.request<QuestionCommentLLMAnalysisResultResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/analysis`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name AnalyseDebate
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis
     * @secure
     * @response `200` `QuestionCommentLLMAnalysisResultResponseDTO` OK
     * @response `409` `void` Conflict
     */
    analyseDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QuestionCommentLLMAnalysisResultResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/analysis`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name CreateAttachedLink
     * @request POST:/v1/divergence-point/{divergencePointId}/attached-link
     * @secure
     * @response `201` `AttachedLinkResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createAttachedLink: (divergencePointId: string, data: CreateAttachedLinkDTO, params: RequestParams = {}) =>
      this.http.request<AttachedLinkResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/attached-link`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name GenerateDivergencePointMaterial
     * @request POST:/v1/divergence-point/material
     * @secure
     * @response `200` `DivergencePointMaterialResponseDTO` OK
     * @response `409` `void` Conflict
     */
    generateDivergencePointMaterial: (data: CreateDivergencePointMaterialDTO, params: RequestParams = {}) =>
      this.http.request<DivergencePointMaterialResponseDTO, void>({
        path: `/v1/divergence-point/material`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name GetAll
     * @request GET:/v1/criteria
     * @secure
     * @response `200` `PageCriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAll: (
      query: {
        pageable: Pageable;
        labId?: string;
        query?: string;
        /** @default "ALL" */
        type?: "ALL" | "LAB" | "PRIVATE";
        criteriaType?: "CHALLENGING_SITUATION" | "SUBJECTIVE_QUESTION";
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCriteriaResponseDTO, void>({
        path: `/v1/criteria`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name CreateCriteria
     * @request POST:/v1/criteria
     * @secure
     * @response `201` `CriteriaResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createCriteria: (data: CreateCriteriaRequestDTO, params: RequestParams = {}) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-comment-controller
     * @name GetAllCheckpointCommentsByCheckpointId
     * @request GET:/v1/checkpoint/{id}/comment
     * @secure
     * @response `200` `PageCheckpointCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllCheckpointCommentsByCheckpointId: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCheckpointCommentResponseDTO, void>({
        path: `/v1/checkpoint/${id}/comment`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-comment-controller
     * @name CreateCheckpointComment
     * @request POST:/v1/checkpoint/{id}/comment
     * @secure
     * @response `201` `CheckpointCommentResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createCheckpointComment: (id: string, data: CreateCheckpointCommentDTO, params: RequestParams = {}) =>
      this.http.request<CheckpointCommentResponseDTO, void>({
        path: `/v1/checkpoint/${id}/comment`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-comment-controller
     * @name ReplyCheckpointComment
     * @request POST:/v1/checkpoint/comment/{commentId}/reply
     * @secure
     * @response `201` `CheckpointCommentResponseDTO` Created
     * @response `409` `void` Conflict
     */
    replyCheckpointComment: (commentId: string, data: CreateCheckpointCommentDTO, params: RequestParams = {}) =>
      this.http.request<CheckpointCommentResponseDTO, void>({
        path: `/v1/checkpoint/comment/${commentId}/reply`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name CreateChatRoom
     * @request POST:/v1/chat-room
     * @secure
     * @response `201` `ChatRoomResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createChatRoom: (data: CreateChatRoomRequestDTO, params: RequestParams = {}) =>
      this.http.request<ChatRoomResponseDTO, void>({
        path: `/v1/chat-room`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags behavioral-profile-controller
     * @name GetAllWritingStyles1
     * @request GET:/v1/behavioral-profile
     * @secure
     * @response `200` `PageBehavioralProfileResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllWritingStyles1: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageBehavioralProfileResponseDTO, void>({
        path: `/v1/behavioral-profile`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags behavioral-profile-controller
     * @name CreateWritingStyle1
     * @request POST:/v1/behavioral-profile
     * @secure
     * @response `201` `BehavioralProfileResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createWritingStyle1: (data: CreateBehavioralProfileDTO, params: RequestParams = {}) =>
      this.http.request<BehavioralProfileResponseDTO, void>({
        path: `/v1/behavioral-profile`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetAllAssistants
     * @request GET:/v1/assistants
     * @secure
     * @response `200` `PageAssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllAssistants: (
      query: {
        journeyId?: string;
        labId?: string;
        /** @default "ALL" */
        type?: "PUBLIC" | "PRIVATE" | "ALL" | "JOURNEY" | "LAB";
        /** @default false */
        simple?: boolean;
        query?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageAssistantResponseDTO, void>({
        path: `/v1/assistants`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name CreateAssistant
     * @request POST:/v1/assistants
     * @secure
     * @response `201` `AssistantResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createAssistant: (data: AssistantDTO, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags applet-controller
     * @name CreateApplet
     * @request POST:/v1/applet/create
     * @secure
     * @response `201` `AppletResponseDTO` Created
     * @response `409` `void` Conflict
     */
    createApplet: (data: CreateAppletDTO, params: RequestParams = {}) =>
      this.http.request<AppletResponseDTO, void>({
        path: `/v1/applet/create`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-summary-controller
     * @name Reduce
     * @request PATCH:/v1/question/summary/{questionSummaryId}/reduce
     * @secure
     * @response `200` `QuestionSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    reduce: (questionSummaryId: string, params: RequestParams = {}) =>
      this.http.request<QuestionSummaryResponseDTO, void>({
        path: `/v1/question/summary/${questionSummaryId}/reduce`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-summary-controller
     * @name Hide
     * @request PATCH:/v1/question/summary/{questionSummaryId}/hide
     * @secure
     * @response `200` `QuestionSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    hide: (questionSummaryId: string, data: UpdateQuestionSummaryHideDTO, params: RequestParams = {}) =>
      this.http.request<QuestionSummaryResponseDTO, void>({
        path: `/v1/question/summary/${questionSummaryId}/hide`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name UpdateMapItemPosition
     * @request PATCH:/v1/project/{projectId}/maps/switch-positions
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateMapItemPosition: (projectId: string, data: MapItemPositionDTO[], params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${projectId}/maps/switch-positions`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name UpdateProjectVisibility
     * @request PATCH:/v1/project/{id}/visibility
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateProjectVisibility: (id: string, data: UpdateProjectVisibilityDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name RemoveMember
     * @request DELETE:/v1/project/{id}/user/{userId}
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    removeMember: (id: string, userId: string, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/${userId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name UpdateMemberRole
     * @request PATCH:/v1/project/{id}/user/{userId}
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateMemberRole: (id: string, userId: string, data: ProjectRolesNewUserDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/${userId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name AnswerProjectNda
     * @request PATCH:/v1/project/{id}/user/nda
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    answerProjectNda: (id: string, data: AnswerProjectNdaDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/nda`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name ApproveMember
     * @request PATCH:/v1/project/{id}/user/approve
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    approveMember: (id: string, data: ApproveProjectUsersDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/approve`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name UpdateRequestNda
     * @request PATCH:/v1/project/{id}/request-nda
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateRequestNda: (id: string, data: UpdateProjectRequestNdaDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/request-nda`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name EnableAi
     * @request PATCH:/v1/project/{id}/enable-ai
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    enableAi: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/project/${id}/enable-ai`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name DisableAi
     * @request PATCH:/v1/project/{id}/disable-ai
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    disableAi: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/project/${id}/disable-ai`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags notice-point-controller
     * @name UpdateNoticePointVisibility
     * @request PATCH:/v1/notice-point/{noticePointId}/visibility
     * @secure
     * @response `200` `NoticePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateNoticePointVisibility: (noticePointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.http.request<NoticePointResponseDTO, void>({
        path: `/v1/notice-point/${noticePointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name UpdateDivergencePointVisibility
     * @request PATCH:/v1/monitor-point/{monitorPointId}/visibility
     * @secure
     * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    updateDivergencePointVisibility: (monitorPointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.http.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name AppendStatus
     * @request PATCH:/v1/monitor-point/{monitorPointId}/status
     * @secure
     * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    appendStatus: (
      monitorPointId: string,
      data: CreateQualitativeMonitorPointStatusRequestDTO | CreateQuantitativeMonitorPointStatusRequestDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/status`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name UpdateEssayPointVisibility
     * @request PATCH:/v1/essay-point/{essayPointId}/visibility
     * @secure
     * @response `200` `EssayPointDTO` OK
     * @response `409` `void` Conflict
     */
    updateEssayPointVisibility: (essayPointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.http.request<EssayPointDTO, void>({
        path: `/v1/essay-point/${essayPointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableUserEvaluationMode
     * @request PATCH:/v1/essay-point/{essayPointId}/user-evaluation-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    enableUserEvaluationMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/user-evaluation-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableUserEvaluationMode
     * @request PATCH:/v1/essay-point/{essayPointId}/user-evaluation-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    disableUserEvaluationMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/user-evaluation-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name DisagreeToResponse
     * @request PATCH:/v1/essay-point/{essayPointId}/responses/{responseId}/disagree
     * @secure
     * @response `200` `EssayPointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    disagreeToResponse: (essayPointId: string, responseId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${responseId}/disagree`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name AgreeToResponse
     * @request PATCH:/v1/essay-point/{essayPointId}/responses/{responseId}/agree
     * @secure
     * @response `200` `EssayPointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    agreeToResponse: (essayPointId: string, responseId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${responseId}/agree`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name EvaluateResponse
     * @request PATCH:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}/evaluate
     * @secure
     * @response `200` `EssayPointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    evaluateResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}/evaluate`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name EvaluateAllResponse
     * @request PATCH:/v1/essay-point/{essayPointId}/responses/all/evaluate
     * @secure
     * @response `202` `void` Accepted
     * @response `409` `void` Conflict
     */
    evaluateAllResponse: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/responses/all/evaluate`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableSingleResponseMode
     * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    enableSingleResponseMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/multiple-response-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableSingleResponseMode
     * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    disableSingleResponseMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/multiple-response-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableIndividualMode
     * @request PATCH:/v1/essay-point/{essayPointId}/individual-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    enableIndividualMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/individual-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableIndividualMode
     * @request PATCH:/v1/essay-point/{essayPointId}/individual-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    disableIndividualMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/individual-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableIncognitoMode
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    enableIncognitoMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/incognito-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableIncognitoMode
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    disableIncognitoMode: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/incognito-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name UpdateDivergencePointVisibility1
     * @request PATCH:/v1/divergence-point/{divergencePointId}/visibility
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateDivergencePointVisibility1: (
      divergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name UpdateRequestNda1
     * @request PATCH:/v1/divergence-point/{divergencePointId}/incognito-mode
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateRequestNda1: (
      divergencePointId: string,
      data: UpdateDivergencePointIncognitoModeDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/incognito-mode`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name UpdateApprovedStatus
     * @request PATCH:/v1/divergence-point/{divergencePointId}/approved
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateApprovedStatus: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/approved`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name RemoveSharedLabId
     * @request PATCH:/v1/criteria/{id}/unshare-lab
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    removeSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}/unshare-lab`,
        method: "PATCH",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name AddSharedLabId
     * @request PATCH:/v1/criteria/{id}/share-lab
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}/share-lab`,
        method: "PATCH",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name EnableSharedWithLabs
     * @request PATCH:/v1/criteria/{id}/enable-shared-with-labs
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    enableSharedWithLabs: (id: string, params: RequestParams = {}) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}/enable-shared-with-labs`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name DisableSharedWithLabs
     * @request PATCH:/v1/criteria/{id}/disable-shared-with-labs
     * @secure
     * @response `200` `CriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    disableSharedWithLabs: (id: string, params: RequestParams = {}) =>
      this.http.request<CriteriaResponseDTO, void>({
        path: `/v1/criteria/${id}/disable-shared-with-labs`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name GetConvergencePoint
     * @request GET:/v1/convergence-point/{convergencePointId}
     * @secure
     * @response `200` `ConvergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.http.request<ConvergencePointResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name DeleteConvergencePoint
     * @request DELETE:/v1/convergence-point/{convergencePointId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/convergence-point/${convergencePointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name UpdateConvergencePoint
     * @request PATCH:/v1/convergence-point/{convergencePointId}
     * @secure
     * @response `200` `ConvergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateConvergencePoint: (convergencePointId: string, data: UpdateConvergencePointDTO, params: RequestParams = {}) =>
      this.http.request<ConvergencePointResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-controller
     * @name UpdateConvergencePointVisibility
     * @request PATCH:/v1/convergence-point/{convergencePointId}/visibility
     * @secure
     * @response `200` `ConvergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateConvergencePointVisibility: (
      convergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {},
    ) =>
      this.http.request<ConvergencePointResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-controller
     * @name UpdateCheckpointVisibility
     * @request PATCH:/v1/check-point/{checkpointId}/visibility
     * @secure
     * @response `200` `CheckpointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    updateCheckpointVisibility: (checkpointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.http.request<CheckpointResponseDTO, void>({
        path: `/v1/check-point/${checkpointId}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name SummarizeChatRoomWindow
     * @request PATCH:/v1/chat-room/{id}/window/{windowId}/summarize
     * @secure
     * @response `200` `ChatWindowResponseDTO` OK
     * @response `409` `void` Conflict
     */
    summarizeChatRoomWindow: (id: string, windowId: string, params: RequestParams = {}) =>
      this.http.request<ChatWindowResponseDTO, void>({
        path: `/v1/chat-room/${id}/window/${windowId}/summarize`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name OpenWindow
     * @request PATCH:/v1/chat-room/{id}/open-window
     * @secure
     * @response `202` `ChatWindowResponseDTO` Accepted
     * @response `409` `void` Conflict
     */
    openWindow: (id: string, params: RequestParams = {}) =>
      this.http.request<ChatWindowResponseDTO, void>({
        path: `/v1/chat-room/${id}/open-window`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name SendMessage
     * @request PATCH:/v1/chat-room/{id}/message
     * @secure
     * @response `200` `ChatWindowLastResponseResponseDTO` OK
     * @response `409` `void` Conflict
     */
    sendMessage: (
      id: string,
      data: SendMessageToChatRoomRequestDTO,
      query?: {
        /** @default false */
        openWindow?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<ChatWindowLastResponseResponseDTO, void>({
        path: `/v1/chat-room/${id}/message`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name CloseRoom
     * @request PATCH:/v1/chat-room/{id}/close
     * @secure
     * @response `200` `ChatRoomResponseDTO` OK
     * @response `409` `void` Conflict
     */
    closeRoom: (id: string, params: RequestParams = {}) =>
      this.http.request<ChatRoomResponseDTO, void>({
        path: `/v1/chat-room/${id}/close`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name RemoveSharedLabId1
     * @request PATCH:/v1/assistants/{id}/unshare-lab
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    removeSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/unshare-lab`,
        method: "PATCH",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name AddSharedLabId1
     * @request PATCH:/v1/assistants/{id}/share-lab
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    addSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/share-lab`,
        method: "PATCH",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name EnableSharedLab
     * @request PATCH:/v1/assistants/{id}/enable-share-lab
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    enableSharedLab: (id: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-lab`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name EnableShareCommunity
     * @request PATCH:/v1/assistants/{id}/enable-share-community
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    enableShareCommunity: (id: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-community`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name DisableSharedLab
     * @request PATCH:/v1/assistants/{id}/disable-share-lab
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    disableSharedLab: (id: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-lab`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name DisableShareCommunity
     * @request PATCH:/v1/assistants/{id}/disable-share-community
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `409` `void` Conflict
     */
    disableShareCommunity: (id: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-community`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name ListOfTheMostInfluentialUsers
     * @request GET:/v1/project/{projectId}/influential-users
     * @secure
     * @response `200` `(AuthorScoreDTO)[]` OK
     * @response `409` `void` Conflict
     */
    listOfTheMostInfluentialUsers: (
      projectId: string,
      query: {
        map: string[];
        divergencePoint: string[];
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AuthorScoreDTO[], void>({
        path: `/v1/project/${projectId}/influential-users`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetProjectUsers
     * @request GET:/v1/project/{id}/users/internal
     * @secure
     * @response `200` `(ProjectMemberResponseInternalDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getProjectUsers: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectMemberResponseInternalDTO[], void>({
        path: `/v1/project/${id}/users/internal`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name GetUsersInteractions
     * @request GET:/v1/project/{id}/user-engagement
     * @secure
     * @response `200` `(ProjectMemberStatisticsVO)[]` OK
     * @response `409` `void` Conflict
     */
    getUsersInteractions: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectMemberStatisticsVO[], void>({
        path: `/v1/project/${id}/user-engagement`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetProjectStatistics
     * @request GET:/v1/project/{id}/statistics
     * @secure
     * @response `200` `ProjectStatisticsVO` OK
     * @response `409` `void` Conflict
     */
    getProjectStatistics: (id: string, params: RequestParams = {}) =>
      this.http.request<ProjectStatisticsVO, void>({
        path: `/v1/project/${id}/statistics`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetCommentEngagementByMap
     * @request GET:/v1/project/{id}/map-engagement
     * @secure
     * @response `200` `(MapStatisticsVO)[]` OK
     * @response `409` `void` Conflict
     */
    getCommentEngagementByMap: (id: string, params: RequestParams = {}) =>
      this.http.request<MapStatisticsVO[], void>({
        path: `/v1/project/${id}/map-engagement`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetCommentEngagementByContent
     * @request GET:/v1/project/{id}/divergence-point-engagement
     * @secure
     * @response `200` `(CommentEngagementByDivergencePointVO)[]` OK
     * @response `409` `void` Conflict
     */
    getCommentEngagementByContent: (id: string, params: RequestParams = {}) =>
      this.http.request<CommentEngagementByDivergencePointVO[], void>({
        path: `/v1/project/${id}/divergence-point-engagement`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name GetUserProjectParticipation
     * @request GET:/v1/project/user/{userId}/participation
     * @secure
     * @response `200` `(ProjectParticipationResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getUserProjectParticipation: (userId: string, params: RequestParams = {}) =>
      this.http.request<ProjectParticipationResponseDTO[], void>({
        path: `/v1/project/user/${userId}/participation`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name GetMeProjectParticipation
     * @request GET:/v1/project/user/me/participation
     * @secure
     * @response `200` `(ProjectParticipationResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getMeProjectParticipation: (params: RequestParams = {}) =>
      this.http.request<ProjectParticipationResponseDTO[], void>({
        path: `/v1/project/user/me/participation`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name Enrollment
     * @request GET:/v1/project/user/me/enroll
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    enrollment: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/user/me/enroll`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetSummaryProjectsByUser
     * @request GET:/v1/project/summary
     * @secure
     * @response `200` `PageProjectSummaryDTO` OK
     * @response `409` `void` Conflict
     */
    getSummaryProjectsByUser: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        visibility?: "PRIVATE" | "PUBLIC";
        projectRoles?: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageProjectSummaryDTO, void>({
        path: `/v1/project/summary`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetReportSummaryProjectsByUser
     * @request GET:/v1/project/summary/report
     * @secure
     * @response `200` `(ProjectSummaryReportVO)[]` OK
     * @response `409` `void` Conflict
     */
    getReportSummaryProjectsByUser: (params: RequestParams = {}) =>
      this.http.request<ProjectSummaryReportVO[], void>({
        path: `/v1/project/summary/report`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetLabsWithProjects
     * @request GET:/v1/project/lab
     * @secure
     * @response `200` `(LabResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getLabsWithProjects: (params: RequestParams = {}) =>
      this.http.request<LabResponseDTO[], void>({
        path: `/v1/project/lab`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetAllProjectsExplore
     * @request GET:/v1/project/explore
     * @secure
     * @response `200` `PageProjectExploreDTO` OK
     * @response `409` `void` Conflict
     */
    getAllProjectsExplore: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        free?: boolean;
        userId?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageProjectExploreDTO, void>({
        path: `/v1/project/explore`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name GetDivergencePointById
     * @request GET:/v1/monitor-point/{monitorPointId}
     * @secure
     * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    getDivergencePointById: (monitorPointId: string, params: RequestParams = {}) =>
      this.http.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name DeleteMonitorPointById
     * @request DELETE:/v1/monitor-point/{monitorPointId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteMonitorPointById: (monitorPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/monitor-point/${monitorPointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name GetStatus
     * @request GET:/v1/monitor-point/{monitorPointId}/status/{statusId}
     * @secure
     * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
     * @response `409` `void` Conflict
     */
    getStatus: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.http.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/status/${statusId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name DeleteStatus
     * @request DELETE:/v1/monitor-point/{monitorPointId}/status/{statusId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteStatus: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/monitor-point/${monitorPointId}/status/${statusId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name GetStatusCommentsGroupedByStatus
     * @request GET:/v1/monitor-point/{monitorPointId}/comments
     * @secure
     * @response `200` `(MonitorPointStatusCommentGroupedByStatus)[]` OK
     * @response `409` `void` Conflict
     */
    getStatusCommentsGroupedByStatus: (monitorPointId: string, params: RequestParams = {}) =>
      this.http.request<MonitorPointStatusCommentGroupedByStatus[], void>({
        path: `/v1/monitor-point/${monitorPointId}/comments`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name GetComment
     * @request GET:/v1/monitor-point/{monitorPointId}/comments/{commentId}
     * @secure
     * @response `200` `MonitorPointStatusCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getComment: (monitorPointId: string, commentId: string, params: RequestParams = {}) =>
      this.http.request<MonitorPointStatusCommentResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}/comments/${commentId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-plan-usage-controller
     * @name GetPlanUsage
     * @request GET:/v1/me/plan-usage
     * @secure
     * @response `200` `AccountPlanUsageSummaryResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getPlanUsage: (
      query?: {
        includeSharingMembers?: boolean;
        includeParticipation?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AccountPlanUsageSummaryResponseDTO, void>({
        path: `/v1/me/plan-usage`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-plan-usage-controller
     * @name GetPlanUsageParticipation
     * @request GET:/v1/me/plan-usage/sharing/participation/{accountSharingUserId}
     * @secure
     * @response `200` `AccountPlanUsageVO` OK
     * @response `409` `void` Conflict
     */
    getPlanUsageParticipation: (accountSharingUserId: string, params: RequestParams = {}) =>
      this.http.request<AccountPlanUsageVO, void>({
        path: `/v1/me/plan-usage/sharing/participation/${accountSharingUserId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-plan-usage-controller
     * @name GetPlanUsageByLabs
     * @request GET:/v1/me/plan-usage/lab
     * @secure
     * @response `200` `(AccountPlanUsageLabsVO)[]` OK
     * @response `409` `void` Conflict
     */
    getPlanUsageByLabs: (
      query?: {
        includeParticipation?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<AccountPlanUsageLabsVO[], void>({
        path: `/v1/me/plan-usage/lab`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name GetMapWordCloud
     * @request GET:/v1/map/{id}/word-cloud
     * @secure
     * @response `200` `WordCloudResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getMapWordCloud: (id: string, params: RequestParams = {}) =>
      this.http.request<WordCloudResponseDTO, void>({
        path: `/v1/map/${id}/word-cloud`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name GetMapStatistics
     * @request GET:/v1/map/{id}/statistics
     * @secure
     * @response `200` `MapStatisticsVO` OK
     * @response `409` `void` Conflict
     */
    getMapStatistics: (id: string, params: RequestParams = {}) =>
      this.http.request<MapStatisticsVO, void>({
        path: `/v1/map/${id}/statistics`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetLabsWithProjectsByLabId
     * @request GET:/v1/lab/{labOwnerId}/projects
     * @secure
     * @response `200` `PageLabStatisticsVO` OK
     * @response `409` `void` Conflict
     */
    getLabsWithProjectsByLabId: (
      labOwnerId: string,
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageLabStatisticsVO, void>({
        path: `/v1/lab/${labOwnerId}/projects`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetLabsWithProjectsByLabIdAndUserId
     * @request GET:/v1/lab/{labOwnerId}/projects/user/{userId}
     * @secure
     * @response `200` `PageProjectViewVO` OK
     * @response `409` `void` Conflict
     */
    getLabsWithProjectsByLabIdAndUserId: (
      labOwnerId: string,
      userId: string,
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageProjectViewVO, void>({
        path: `/v1/lab/${labOwnerId}/projects/user/${userId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetProjectsBySubdomain
     * @request GET:/v1/lab/subdomain/projects
     * @secure
     * @response `200` `PageLabStatisticsVO` OK
     * @response `409` `void` Conflict
     */
    getProjectsBySubdomain: (
      query: {
        subdomain: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageLabStatisticsVO, void>({
        path: `/v1/lab/subdomain/projects`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetSharedLabsWithMe
     * @request GET:/v1/lab/shared
     * @secure
     * @response `200` `PageLabRolesCountDTO` OK
     * @response `409` `void` Conflict
     */
    getSharedLabsWithMe: (
      query: {
        labName?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageLabRolesCountDTO, void>({
        path: `/v1/lab/shared`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags lab-controller
     * @name GetLabsWithProjects1
     * @request GET:/v1/lab/projects
     * @secure
     * @response `200` `PageLabStatisticsVO` OK
     * @response `409` `void` Conflict
     */
    getLabsWithProjects1: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageLabStatisticsVO, void>({
        path: `/v1/lab/projects`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-summary-controller
     * @name FindAll
     * @request GET:/v1/journey/summary
     * @secure
     * @response `200` `PageJourneySummaryDTO` OK
     * @response `409` `void` Conflict
     */
    findAll: (
      query: {
        q?: string;
        /** @default false */
        onlyMentors?: boolean;
        subdomain?: string;
        page: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageJourneySummaryDTO, void>({
        path: `/v1/journey/summary`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-summary-controller
     * @name FindById
     * @request GET:/v1/journey/summary/{id}
     * @secure
     * @response `200` `JourneySummaryDTO` OK
     * @response `409` `void` Conflict
     */
    findById: (
      id: string,
      query?: {
        /** @default false */
        onlyMentors?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<JourneySummaryDTO, void>({
        path: `/v1/journey/summary/${id}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-summary-controller
     * @name GetJourneySummaryPeople
     * @request GET:/v1/journey/summary/{id}/people
     * @secure
     * @response `200` `(JourneySummaryMemberDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getJourneySummaryPeople: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<JourneySummaryMemberDTO[], void>({
        path: `/v1/journey/summary/${id}/people`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-summary-controller
     * @name GetJourneySummaryMentors
     * @request GET:/v1/journey/summary/{id}/mentors
     * @secure
     * @response `200` `(JourneySummaryMemberDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getJourneySummaryMentors: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<JourneySummaryMemberDTO[], void>({
        path: `/v1/journey/summary/${id}/mentors`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-summary-controller
     * @name GetJourneySummaryActivePeople
     * @request GET:/v1/journey/summary/{id}/active-people
     * @secure
     * @response `200` `(JourneySummaryMemberDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getJourneySummaryActivePeople: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<JourneySummaryMemberDTO[], void>({
        path: `/v1/journey/summary/${id}/active-people`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name GetEssayPoint
     * @request GET:/v1/essay-point/{essayPointId}
     * @secure
     * @response `200` `EssayPointDetailDTO` OK
     * @response `409` `void` Conflict
     */
    getEssayPoint: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointDetailDTO, void>({
        path: `/v1/essay-point/${essayPointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DeleteEssayPoint
     * @request DELETE:/v1/essay-point/{essayPointId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteEssayPoint: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name GetEssayPointResponse
     * @request GET:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
     * @secure
     * @response `200` `EssayPointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getEssayPointResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.http.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name DeleteResponse
     * @request DELETE:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
     * @secure
     * @response `202` `void` Accepted
     * @response `409` `void` Conflict
     */
    deleteResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name CountResponses
     * @request GET:/v1/essay-point/{essayPointId}/responses/count
     * @secure
     * @response `200` `UserEssayPointCountResponsesVO` OK
     * @response `409` `void` Conflict
     */
    countResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.http.request<UserEssayPointCountResponsesVO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/count`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name GetDivergencePointById1
     * @request GET:/v1/divergence-point/{divergencePointId}
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getDivergencePointById1: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name DeleteDivergencePointById
     * @request DELETE:/v1/divergence-point/{divergencePointId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name GetQuestionsDivergencePointById
     * @request GET:/v1/divergence-point/{divergencePointId}/question
     * @secure
     * @response `200` `DivergencePointQuestionResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getQuestionsDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<DivergencePointQuestionResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetContentComments
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/content
     * @secure
     * @response `200` `QuestionCommentContentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getContentComments: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.http.request<QuestionCommentContentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/content`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetCommentsByQuestionIdGroupedByQuestionReport
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/report
     * @secure
     * @response `200` `CommentsByQuestionVO` OK
     * @response `409` `void` Conflict
     */
    getCommentsByQuestionIdGroupedByQuestionReport: (
      divergencePointId: string,
      questionId: string,
      params: RequestParams = {},
    ) =>
      this.http.request<CommentsByQuestionVO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/report`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name CountAllQuestionCommentsWithAssistantComment
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}/all/count
     * @secure
     * @response `202` `CountResponsesWithoutAssistantCommentDTO` Accepted
     * @response `409` `void` Conflict
     */
    countAllQuestionCommentsWithAssistantComment: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      query?: {
        /** @format date-time */
        until?: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<CountResponsesWithoutAssistantCommentDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/assisted/${assistantId}/all/count`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetQuestionCountComments
     * @request GET:/v1/divergence-point/{divergencePointId}/question/comment/count
     * @secure
     * @response `200` `(QuestionItemDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getQuestionCountComments: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<QuestionItemDTO[], void>({
        path: `/v1/divergence-point/${divergencePointId}/question/comment/count`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetCommentsGroupedByQuestionReport
     * @request GET:/v1/divergence-point/{divergencePointId}/comment/report
     * @secure
     * @response `200` `(CommentsGroupedByQuestionVO)[]` OK
     * @response `409` `void` Conflict
     */
    getCommentsGroupedByQuestionReport: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<CommentsGroupedByQuestionVO[], void>({
        path: `/v1/divergence-point/${divergencePointId}/comment/report`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name HasCommentContributionOnContent
     * @request GET:/v1/divergence-point/{divergencePointId}/comment/contribution
     * @secure
     * @response `200` `DivergencePointCommentContributionResponseDTO` OK
     * @response `409` `void` Conflict
     */
    hasCommentContributionOnContent: (divergencePointId: string, params: RequestParams = {}) =>
      this.http.request<DivergencePointCommentContributionResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/comment/contribution`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name GetSubjectiveQuestionCriteria
     * @request GET:/v1/criteria/default/subjective-question
     * @secure
     * @response `200` `PageCriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getSubjectiveQuestionCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCriteriaResponseDTO, void>({
        path: `/v1/criteria/default/subjective-question`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags criteria-controller
     * @name GetChallengingSituationCriteria
     * @request GET:/v1/criteria/default/challenging-situation
     * @secure
     * @response `200` `PageCriteriaResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getChallengingSituationCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCriteriaResponseDTO, void>({
        path: `/v1/criteria/default/challenging-situation`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags convergence-point-answer-controller
     * @name GetConvergencePointAnswer
     * @request GET:/v1/convergence-point/{convergencePointId}/answer/me
     * @secure
     * @response `200` `ConvergencePointAnswerResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getConvergencePointAnswer: (convergencePointId: string, params: RequestParams = {}) =>
      this.http.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}/answer/me`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-comment-controller
     * @name GetAllReplyCheckpointCommentsByParentId
     * @request GET:/v1/checkpoint/comment/{parentId}/reply
     * @secure
     * @response `200` `PageCheckpointCommentResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAllReplyCheckpointCommentsByParentId: (
      parentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageCheckpointCommentResponseDTO, void>({
        path: `/v1/checkpoint/comment/${parentId}/reply`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name GetChatRoom
     * @request GET:/v1/chat-room/{id}
     * @secure
     * @response `200` `ChatRoomResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getChatRoom: (id: string, params: RequestParams = {}) =>
      this.http.request<ChatRoomResponseDTO, void>({
        path: `/v1/chat-room/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name GetCurrentWindow
     * @request GET:/v1/chat-room/{id}/current-window
     * @secure
     * @response `200` `ChatWindowResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getCurrentWindow: (id: string, params: RequestParams = {}) =>
      this.http.request<ChatWindowResponseDTO, void>({
        path: `/v1/chat-room/${id}/current-window`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags chat-room-controller
     * @name CheckChatUsage
     * @request GET:/v1/chat-room/usage/me/free-chat-availability
     * @secure
     * @response `200` `boolean` OK
     * @response `409` `void` Conflict
     */
    checkChatUsage: (
      query?: {
        /** @format date */
        day?: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<boolean, void>({
        path: `/v1/chat-room/usage/me/free-chat-availability`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetWritingStyles
     * @request GET:/v1/assistants/writing-styles
     * @secure
     * @response `200` `(WritingStylesResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getWritingStyles: (params: RequestParams = {}) =>
      this.http.request<WritingStylesResponseDTO[], void>({
        path: `/v1/assistants/writing-styles`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetBehavioralProfile
     * @request GET:/v1/assistants/behavioral-profile
     * @secure
     * @response `200` `(BehavioralProfileResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getBehavioralProfile: (params: RequestParams = {}) =>
      this.http.request<BehavioralProfileResponseDTO[], void>({
        path: `/v1/assistants/behavioral-profile`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetAllAssistantsById
     * @request GET:/v1/assistants/author/{authorId}
     * @secure
     * @response `200` `(AssistantResponseDTO)[]` OK
     * @response `409` `void` Conflict
     */
    getAllAssistantsById: (authorId: string, params: RequestParams = {}) =>
      this.http.request<AssistantResponseDTO[], void>({
        path: `/v1/assistants/author/${authorId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags applet-controller
     * @name GetAll1
     * @request GET:/v1/applet
     * @secure
     * @response `200` `PageAppletResponseDTO` OK
     * @response `409` `void` Conflict
     */
    getAll1: (
      query: {
        pageable: Pageable;
        title?: string;
      },
      params: RequestParams = {},
    ) =>
      this.http.request<PageAppletResponseDTO, void>({
        path: `/v1/applet`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags gpt-question-summary-controller
     * @name Delete1
     * @request DELETE:/v1/question/gptsummary/{questionSummaryId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    delete1: (questionSummaryId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/question/gptsummary/${questionSummaryId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name DeleteQuestionComment
     * @request DELETE:/v1/question/comment/{questionCommentId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteQuestionComment: (questionCommentId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/question/comment/${questionCommentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-user-controller
     * @name DisapproveMember
     * @request DELETE:/v1/project/{id}/user/disapprove
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `409` `void` Conflict
     */
    disapproveMember: (id: string, data: DisapproveProjectUsersDTO, params: RequestParams = {}) =>
      this.http.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/disapprove`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name RemoveConnectionLink
     * @request DELETE:/v1/project/{id}/connection-link/{connectionLinkId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    removeConnectionLink: (id: string, connectionLinkId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/project/${id}/connection-link/${connectionLinkId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name DeleteComment
     * @request DELETE:/v1/monitor-point/comments/{id}
     * @secure
     * @response `200` `void` OK
     * @response `409` `void` Conflict
     */
    deleteComment: (id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/monitor-point/comments/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name DeleteDebateSummary
     * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary/{id}
     * @secure
     * @response `202` `void` Accepted
     * @response `409` `void` Conflict
     */
    deleteDebateSummary: (divergencePointId: string, questionId: string, id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/summary/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name DeleteDebateAnalysis
     * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}/analysis/{id}
     * @secure
     * @response `202` `void` Accepted
     * @response `409` `void` Conflict
     */
    deleteDebateAnalysis: (divergencePointId: string, questionId: string, id: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/analysis/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name DeleteAttachedLink
     * @request DELETE:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteAttachedLink: (divergencePointId: string, attachedLinkId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/attached-link/${attachedLinkId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags checkpoint-comment-controller
     * @name DeleteCheckpointCommentById
     * @request DELETE:/v1/checkpoint/comment/{commentId}
     * @secure
     * @response `204` `void` No Content
     * @response `409` `void` Conflict
     */
    deleteCheckpointCommentById: (commentId: string, params: RequestParams = {}) =>
      this.http.request<void, void>({
        path: `/v1/checkpoint/comment/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  gpt = {
    /**
     * No description
     *
     * @tags gpt-controller
     * @name Generate
     * @request POST:/gpt/learn
     * @secure
     * @response `200` `ChatCompletion` OK
     * @response `409` `void` Conflict
     */
    generate: (data: GptLearnDTO, params: RequestParams = {}) =>
      this.http.request<ChatCompletion, void>({
        path: `/gpt/learn`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
}
