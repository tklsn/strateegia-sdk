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
  point_type:
    | "DIVERGENCE"
    | "ESSAY"
    | "CONVERSATION"
    | "CONVERGENCE"
    | "NOTICE"
    | "MONITOR";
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
  current_status?:
    | QualitativeMonitorPointStatusResponseDTO
    | QuantitativeMonitorPointStatusResponseDTO;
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

export type CreateQualitativeMonitorPointStatusRequestDTO =
  CreateMonitorPointStatusRequestDTO & {
    value: string;
  };

export type CreateQuantitativeMonitorPointStatusRequestDTO =
  CreateMonitorPointStatusRequestDTO & {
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
  paged?: boolean;
  unpaged?: boolean;
  /** @format int32 */
  page_number?: number;
  /** @format int32 */
  page_size?: number;
}

export interface SortObject {
  empty?: boolean;
  unsorted?: boolean;
  sorted?: boolean;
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
  plan_type:
    | "BASIC"
    | "PRO"
    | "TEAM"
    | "BUSINESS"
    | "COMPANY"
    | "ENTERPRISE"
    | "ECOSYSTEM"
    | "CUSTOM";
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
