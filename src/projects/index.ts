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
  /** @minLength 1 */
  pt_acronym: string;
  /** @minLength 1 */
  es_acronym: string;
  /** @minLength 1 */
  en_acronym: string;
  /** @minLength 1 */
  pt_text: string;
  /** @minLength 1 */
  es_text: string;
  /** @minLength 1 */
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

export interface AnswerStatusPointDTO {
  /** @minItems 1 */
  answers: QuestionAnswerInputDTO[];
  finalize: boolean;
}

export interface QuestionAnswerInputDTO {
  /** @minLength 1 */
  question_id: string;
  selected_option_ids: string[];
  text?: string;
}

export interface QuestionAnswerResponseDTO {
  question_id: string;
  kind: "SINGLE_CHOICE" | "MULTI_CHOICE" | "SHORT_TEXT";
  selected_option_ids: string[];
  text?: string;
}

export interface StatusPointAnswerResponseDTO {
  id: string;
  status_point_id: string;
  finalized: boolean;
  /** @format int32 */
  sequence_number: number;
  answers: QuestionAnswerResponseDTO[];
}

export interface UpdateQuestionSummaryDTO {
  /** @minLength 1 */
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

export interface EmailInvite {
  id?: string;
  email: string;
  status: "PENDING" | "ACCEPTED" | "REMOVED";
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
  tags: ProjectMemberTagResponseDTO[];
}

export interface ProjectMemberTagResponseDTO {
  id: string;
  name: string;
  /** @format date-time */
  created_at: string;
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
  ai_enabled: boolean;
  available_tags: ProjectMemberTagResponseDTO[];
  emails_invite: EmailInvite[];
}

export interface UpdateNoticePointDTO {
  /**
   * @minLength 0
   * @maxLength 3000
   */
  title?: string;
  /** @minLength 1 */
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
  title?: string;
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
  point_type: "DIVERGENCE" | "ESSAY" | "CONVERSATION" | "CONVERGENCE" | "NOTICE" | "MONITOR" | "STATUS";
  visible: boolean;
}

export interface Position {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export interface Criteria {
  json_key?: string;
  name: string;
  /** @format double */
  grade?: number;
  description: string;
}

export interface UpdateEssayPointResponseEvaluationResultDTO {
  /** @minLength 1 */
  result: string;
  criteria?: Criteria[];
}

export interface AgreementDTO {
  user_id: string;
  name: string;
  /** @format date-time */
  created_at: string;
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatar_url?: string;
  is_assistant?: boolean;
  /** @uniqueItems true */
  tags?: string[];
  assistant?: boolean;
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
  /** @format date-time */
  created_at?: string;
}

export interface CreateCriteriaRequestDTO {
  /** @minLength 1 */
  description: string;
  /** @minLength 1 */
  name: string;
  shared_with_creator_lab: boolean;
  shared_with_labs: boolean;
  /** @uniqueItems true */
  shared_with_labs_ids: string[];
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
  environment?: number;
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
  belief?: number;
  vote?: boolean;
}

export interface AnswerPoll {
  question_id: string;
  options: OptionPoll[];
}

export interface OptionPoll {
  option_id: string;
  vote: boolean;
}

export interface PollAnswerDTO {
  /**
   * @maxItems 2147483647
   * @minItems 1
   */
  answers: AnswerPoll[];
}

export interface UpdateCheckpointDTO {
  /** @format date-time */
  opening_date: string;
  /** @minLength 1 */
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

export interface UpdateCanvasContentDTO {
  content: Record<string, string>;
}

export interface CanvasResponseDTO {
  id: string;
  journey_id: string;
  map_id: string;
  canvas_type: string;
  language: string;
  content: Record<string, string>;
  point_ids: string[];
  question_ids: string[];
  outdated: boolean;
  created_at?: string;
}

export interface UpdateBehavioralProfileDTO {
  /** @minLength 1 */
  acronym: string;
  /** @minLength 1 */
  pt_text: string;
  /** @minLength 1 */
  es_text: string;
  /** @minLength 1 */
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
  /** @minLength 1 */
  name: string;
  /** @minLength 1 */
  years_old: string;
  /** @minLength 1 */
  formation: string;
  /** @minLength 1 */
  behavioral_profile_id: string;
  /** @minLength 1 */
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
  shared_journey?: boolean;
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
  shared_journey?: boolean;
  /** @uniqueItems true */
  shared_journey_ids: string[];
  shared_lab?: boolean;
  /** @uniqueItems true */
  shared_lab_ids: string[];
  shared_by_link: boolean;
  /** @format date-time */
  created_at?: string;
  updated_by?: string;
  /** @format date-time */
  updated_at?: string;
  /** @format int64 */
  use_count: number;
  /** @format int64 */
  likes_count: number;
  /** @format int64 */
  comment_count: number;
  has_liked?: boolean;
  author?: Author;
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
  /** @minLength 1 */
  pt_acronym: string;
  /** @minLength 1 */
  es_acronym: string;
  /** @minLength 1 */
  en_acronym: string;
  /** @minLength 1 */
  pt_text: string;
  /** @minLength 1 */
  es_text: string;
  /** @minLength 1 */
  en_text: string;
}

export interface WriteAnalysisCommand {
  /** @minLength 1 */
  journey_id: string;
  /** @minLength 1 */
  map_id: string;
  prompt_id?: string;
  parameters: Record<string, string[]>;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
  /**
   * @minLength 0
   * @maxLength 3000
   */
  personalized_analysis?: string;
}

export interface WriterAnalysisResponseDTO {
  id: string;
  journey_id: string;
  map_id: string;
  parameters: Record<string, string[]>;
  prompt_id?: string;
  personalized_analysis?: string;
  language: string;
  content: string;
  created_by?: string;
  created_at?: string;
}

export interface WordcloudCommand {
  parameters: Record<string, string[]>;
  /**
   * @format int32
   * @min 5
   * @max 100
   */
  word_count: number;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface WeightedTermDTO {
  term: string;
  /** @format int32 */
  weight: number;
}

export interface QuestionCommentRequestDTO {
  /** @minLength 1 */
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
  /** @format date-time */
  edited_at?: string;
}

export interface CreateProjectDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  title: string;
  /** @minLength 1 */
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
  /** @minLength 1 */
  template_id: string;
}

export interface AddProjectUsersDTO {
  users?: string[];
  emails?: string[];
  usernames?: string[];
}

export interface CreateProjectMemberTagRequestDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name: string;
}

export interface ProjectInviteResponseDTO {
  id?: string;
  project_id: string;
  code: string;
  approve_all: boolean;
  /** @format date-time */
  created_at?: string;
}

export interface CreateInviteForEmailDTO {
  /** @minItems 1 */
  emails: string[];
  white_label_name?: string;
  language: "PT_BR" | "EN_US" | "ES_ES";
  white_label_domain?: string;
}

export interface CreateConnectionLinkDTO {
  /**
   * @minLength 1
   * @maxLength 150
   */
  title: string;
  /** @minLength 1 */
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
  /** @uniqueItems true */
  tags: ProjectMemberTag[];
  is_active: boolean;
  projectRole?: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
  is_pending_approval: boolean;
  is_pending_nda: boolean;
}

export interface ProjectMemberTag {
  id: string;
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
  /** @format double */
  value_percent: number;
};

export interface CreateMonitorPointStatusCommentRequestDTO {
  /** @minLength 1 */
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

export interface ChoiceOptionInputDTO {
  /** @minLength 1 */
  id: string;
  /** @minLength 1 */
  label: string;
  next?: string;
}

export interface CreateStatusPointDTO {
  /**
   * @minLength 0
   * @maxLength 65536
   */
  yaml: string;
  /** @minLength 1 */
  name: string;
  description?: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
  /** @minLength 1 */
  start_question_id: string;
  questions: StatusQuestionInputDTO[];
  behavior: StatusBehaviorInputDTO;
  /** @format date-time */
  closing_date?: string;
  position: Position;
}

export interface StatusBehaviorInputDTO {
  incognito_mode: boolean;
  allow_multiple_answers: boolean;
  block_answer_deletion_mode: boolean;
}

export interface StatusQuestionInputDTO {
  /** @minLength 1 */
  id: string;
  kind: "SINGLE_CHOICE" | "MULTI_CHOICE" | "SHORT_TEXT";
  /** @minLength 1 */
  text: string;
  options: ChoiceOptionInputDTO[];
  /** @format int32 */
  max_selections: number;
  /** @format int32 */
  max_length?: number;
  default_next?: string;
}

export interface ChoiceOptionDTO {
  id: string;
  /** @format int32 */
  order: number;
  label: string;
  next?: string;
}

export interface StatusPointResponseDTO {
  id: string;
  map_id: string;
  position: Position;
  name: string;
  description?: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
  start_question_id: string;
  status: "OPEN" | "CLOSED";
  visible: boolean;
  /** @format int32 */
  answer_count: number;
  incognito_mode: boolean;
  allow_multiple_answers: boolean;
  block_answer_deletion_mode: boolean;
  /** @format date-time */
  closing_date?: string;
  questions: StatusQuestionDTO[];
  share_results_mode: boolean;
}

export interface StatusQuestionDTO {
  id: string;
  /** @format int32 */
  order: number;
  kind: "SINGLE_CHOICE" | "MULTI_CHOICE" | "SHORT_TEXT";
  text: string;
  options: ChoiceOptionDTO[];
  /** @format int32 */
  max_selections: number;
  /** @format int32 */
  max_length?: number;
  default_next?: string;
}

export interface ChatTurnDTO {
  role: "USER" | "ASSISTANT";
  /**
   * @minLength 0
   * @maxLength 16384
   */
  content: string;
}

export interface GenerateStatusRequestDTO {
  /**
   * @minLength 0
   * @maxLength 4096
   */
  brief: string;
  /**
   * @maxItems 20
   * @minItems 0
   */
  conversation_history: ChatTurnDTO[];
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface GenerateStatusResponseDTO {
  status: "READY" | "INVALID";
  yaml: string;
  errors: StatusParseErrorDTO[];
}

export interface StatusParseErrorDTO {
  path: string;
  message: string;
  /** @format int32 */
  line?: number;
  /** @format int32 */
  column?: number;
}

export interface FixStatusYamlRequestDTO {
  /**
   * @minLength 0
   * @maxLength 65536
   */
  yaml: string;
  errors: StatusYamlErrorLocationDTO[];
}

export interface StatusYamlErrorLocationDTO {
  /** @format int32 */
  line: number;
  /** @format int32 */
  column?: number;
}

export interface CreateNoticePointDTO {
  position: PositionDTO;
  /** @minLength 1 */
  description: string;
  send_email: boolean;
  visible: boolean;
  /**
   * @minLength 0
   * @maxLength 3000
   */
  title?: string;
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
  color: "PETROLEUM" | "COBALT" | "PISTACHIO" | "TEAL";
  monitor_type: string;
}

export type CreateQualitativeMonitorPointRequestDTO = UtilRequiredKeys<
  CreateMonitorPointRequestDTO,
  "position" | "name" | "description" | "conclusion_date" | "color"
>;

export type CreateQuantitativeMonitorPointRequestDTO = UtilRequiredKeys<
  CreateMonitorPointRequestDTO,
  "position" | "name" | "description" | "conclusion_date" | "color"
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
  color: "PETROLEUM" | "COBALT" | "PISTACHIO" | "TEAL";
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
  "map_id" | "position" | "name" | "description" | "conclusion_date" | "visible" | "color"
>;

export type QuantitativeMonitorPointResponseDTO = UtilRequiredKeys<
  MonitorPointResponseDTO,
  "map_id" | "position" | "name" | "description" | "conclusion_date" | "visible" | "color"
> & {
  /** @format double */
  goal: number;
  type: string;
  flow: string;
};

export interface CreateEssayPointDTO {
  position: PositionDTO;
  /** @minLength 1 */
  essay_theme: string;
  /** @minLength 1 */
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
  end_time_mode: boolean;
  /** @minLength 1 */
  essay_name: string;
  /** @format date-time */
  closing_date?: string;
  block_answer_deletion_mode: boolean;
  /** @format int32 */
  response_limit?: number;
  hide_evaluation_grade_mode: boolean;
}

export type ChallengingSituationDefaultCriteria = DefaultCriteria;

export type DefaultCriteria = UtilRequiredKeys<Criteria, "json_key" | "name" | "description"> & {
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
  criteria?: (
    | DefaultCriteria
    | UserCriteria
    | ChallengingSituationDefaultCriteria
    | SubjectiveQuestionDefaultCriteria
  )[];
  name: string;
  end_time_mode: boolean;
  /** @format date-time */
  closing_date?: string;
  status: "OPEN" | "CLOSED";
  block_answer_deletion_mode: boolean;
  /** @format int32 */
  response_limit?: number;
  hide_evaluation_grade_mode: boolean;
}

export type SubjectiveQuestionDefaultCriteria = DefaultCriteria;

export type UserCriteria = UtilRequiredKeys<Criteria, "json_key" | "name" | "description">;

export interface CreateDivergencePointDTO {
  /** @minLength 1 */
  tool_id: string;
  position: PositionDTO;
  /**
   * @minLength 3
   * @maxLength 20000
   */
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
  title?: string;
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
  introduction_edited?: boolean;
}

export interface QuestionItem {
  id: string;
  question: string;
  active?: boolean;
  edited?: boolean;
}

export interface ReferenceItem {
  description: string;
  url?: string;
}

export interface ToolResponseDTO {
  id: string;
  title: string;
  description?: string;
  introduction?: string;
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
  name: string;
  type?: "POLL";
  allow_multiple_answers?: boolean;
}

export interface OptionDTO {
  /** @minLength 1 */
  text: string;
}

export interface QuestionDTO {
  /** @minLength 1 */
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
  name?: string;
  type?: "POLL";
  allow_multiple_answers?: boolean;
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
  /** @minLength 1 */
  description: string;
  position: PositionDTO;
  meeting_place?: string;
  visible: boolean;
}

export interface OpenDirectConversationDTO {
  /** @minLength 1 */
  user_id: string;
}

export interface DirectConversationDTO {
  id: string;
  type: "DIRECT" | "GROUP";
  journey_id?: string;
  participant?: DirectParticipantDTO;
  last_message?: DirectLastMessageDTO;
  /** @format int32 */
  unread_count: number;
}

export interface DirectLastMessageDTO {
  id: string;
  sender_id: string;
  text: string;
  /** @format date-time */
  created_at: string;
}

export interface DirectParticipantDTO {
  id: string;
  name: string;
  username: string;
  avatar_url?: string;
}

export interface CreateJourneyChatDTO {
  title: string;
  journey_id: string;
}

export interface ChatMessage {
  text: string;
  author: Author;
  /** @format date-time */
  created_at: string;
}

export interface JourneyChatResponseDTO {
  id: string;
  title: string;
  journey_id: string;
  messages: ChatMessage[];
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
}

export interface AddMessageDTO {
  /** @minLength 1 */
  text: string;
}

export interface CreateEssayPointResponseDTO {
  /**
   * @minLength 0
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 8000
   */
  text: string;
}

export interface ReplyEssayPointResponseDTO {
  /**
   * @minLength 0
   * @maxLength 3000
   */
  text: string;
}

export interface CreateEssayPointSubjectiveQuestionMaterialDTO {
  /** @minLength 1 */
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface EssayPointSubjectiveQuestionMaterialDTO {
  question?: string;
  support?: string;
}

export interface CreateEssayPointChallengingSituationMaterialDTO {
  /** @minLength 1 */
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface EssayPointMaterialChallengingSituationMaterialDTO {
  situation?: string;
  phrase?: string;
}

export interface DivergencePointQuestionRequestDTO {
  /**
   * @minLength 3
   * @maxLength 1000
   */
  question: string;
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
  /** @minLength 1 */
  title: string;
  /** @minLength 1 */
  url: string;
}

export interface CreateDivergencePointMaterialDTO {
  /** @minLength 1 */
  theme: string;
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface DivergencePointMaterialResponseDTO {
  theme_introduction: string;
  questions: string[];
}

export interface SendDirectMessageDTO {
  text?: string;
  journey_id?: string;
}

export interface DirectMessageDTO {
  id: string;
  conversation_id: string;
  journey_id?: string;
  sender_id: string;
  recipient_id?: string;
  text: string;
  /** @format date-time */
  created_at: string;
}

export interface CommitteeAssistantDTO {
  /** @minLength 1 */
  id: string;
  /** @minLength 1 */
  name: string;
  formation?: string;
}

export interface CommitteeCommand {
  /** @minLength 1 */
  journey_id: string;
  /** @minLength 1 */
  map_id: string;
  parameters: Record<string, string[]>;
  /** @minItems 1 */
  questions: CommitteeQuestionDTO[];
  /**
   * @maxItems 2147483647
   * @minItems 2
   */
  assistants: CommitteeAssistantDTO[];
  /**
   * @format int32
   * @min 1
   * @max 5
   */
  cycles: number;
  response_size: "SMALL" | "MEDIUM" | "LARGE";
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
  /**
   * @minLength 0
   * @maxLength 2000
   */
  guidance?: string;
  published: boolean;
  /** @minLength 1 */
  synthesis: string;
  consensus: string[];
  tensions: string[];
  recommendations: string[];
  contributions: CommitteeContributionDTO[];
  /**
   * @format int32
   * @min 0
   */
  failed: number;
}

export interface CommitteeContributionDTO {
  /**
   * @format int32
   * @min 1
   */
  cycle: number;
  /** @minLength 1 */
  question_id: string;
  /** @minLength 1 */
  assistant_id: string;
  type: "ANSWER" | "COMMENT";
  target_assistant_id?: string;
  comment_id?: string;
  /** @minLength 1 */
  text: string;
}

export interface CommitteeQuestionDTO {
  /** @minLength 1 */
  id: string;
  /** @minLength 1 */
  point_id: string;
  /** @minLength 1 */
  text: string;
  point_title?: string;
}

export interface CommitteeAuthorDTO {
  id: string;
  name: string;
}

export interface CommitteeResponseDTO {
  id: string;
  journey_id: string;
  map_id: string;
  parameters: Record<string, string[]>;
  questions: CommitteeQuestionDTO[];
  assistants: CommitteeAssistantDTO[];
  /** @format int32 */
  cycles: number;
  response_size: string;
  language: string;
  guidance?: string;
  published: boolean;
  synthesis: string;
  consensus: string[];
  tensions: string[];
  recommendations: string[];
  contributions: CommitteeContributionDTO[];
  /** @format int32 */
  failed: number;
  created_by: CommitteeAuthorDTO;
  created_at?: string;
}

export interface CreateCheckpointCommentDTO {
  /** @minLength 1 */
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

export interface CanvasCommand {
  /** @minLength 1 */
  journey_id: string;
  /** @minLength 1 */
  map_id: string;
  parameters: Record<string, string[]>;
  canvas_type:
    | "BUSINESS_MODEL"
    | "FLOW_ECOSYSTEM"
    | "PERIPHERAL_OPPORTUNITIES"
    | "INNOVATION_GATES"
    | "SOCIAL_IMPACT"
    | "STRATEGIC_PLANNING"
    | "AIFAST_EVOLUTION"
    | "HACD"
    | "ALIGNMENT_MATRIX"
    | "POSSIBILITIES_MURAL"
    | "CONCEPT_MAP"
    | "ACTION_PLAN";
  language: "PT_BR" | "EN_US" | "DE_DE" | "ZH_CN" | "ES_ES" | "FR_FR";
}

export interface CreateBehavioralProfileDTO {
  /** @minLength 1 */
  acronym: string;
  /** @minLength 1 */
  pt_text: string;
  /** @minLength 1 */
  es_text: string;
  /** @minLength 1 */
  en_text: string;
}

export interface AssistantUseRequestDTO {
  /**
   * @format int64
   * @min 1
   */
  delta: number;
}

export interface AssistantCommentRequestDTO {
  /**
   * @minLength 0
   * @maxLength 3000
   */
  text: string;
}

export interface AssistantCommentResponseDTO {
  id: string;
  assistant_id: string;
  author_id: string;
  author_name: string;
  author_username?: string;
  text: string;
  /** @format date-time */
  created_at: string;
  /** @format date-time */
  updated_at?: string;
  avatar_url?: string;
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

export interface Choice {
  /** @format int32 */
  index: number;
  finish_reason: string;
  message: Message;
}

export interface GptLearnResponseDTO {
  id: string;
  /** @format int64 */
  created: number;
  model: string;
  choices: Choice[];
  usage: Usage;
}

export interface Message {
  role: string;
  content: string;
}

export interface Usage {
  /** @format int32 */
  prompt_tokens: number;
  /** @format int32 */
  completion_tokens: number;
  /** @format int32 */
  total_tokens: number;
}

export interface UpdateVisibilityDTO {
  visible: boolean;
}

export interface UpdateStatusPointNameDTO {
  /** @minLength 1 */
  name: string;
}

export interface UpdateStatusClosingDateDTO {
  /** @format date-time */
  closing_date: string;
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

export interface ProjectMemberSetTagRequestDTO {
  /** @uniqueItems true */
  tags_ids: string[];
}

export interface AnswerProjectNdaDTO {
  answer: boolean;
}

export interface ApproveProjectUsersDTO {
  /** @minItems 1 */
  ids: string[];
}

export interface UpdateProjectRequestNdaDTO {
  request_nda: boolean;
}

export interface UpdateProjectInviteDTO {
  approve_all: boolean;
}

export interface UpdateMonitorPointRequestDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  name?: string;
  /**
   * @minLength 3
   * @maxLength 1000
   */
  description?: string;
  /** @format double */
  goal?: number;
  /** @format date-time */
  conclusion_date?: string;
  color?: "PETROLEUM" | "COBALT" | "PISTACHIO" | "TEAL";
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

export interface UpdatePointPositionDTO {
  /**
   * @format int32
   * @min 0
   */
  row: number;
  /**
   * @format int32
   * @min 0
   */
  col: number;
}

export interface EssayPointResponseLimitDTO {
  /** @format int32 */
  total?: number;
}

export interface UpdateEssayPointDTO {
  /** @format date-time */
  closing_date: string;
}

export interface UpdateSingleReferenceDTO {
  /**
   * @format int32
   * @min 0
   */
  index: number;
  /** @minLength 1 */
  description: string;
  url?: string;
}

export interface UpdateDivergencePointTitleRequestDTO {
  /**
   * @minLength 3
   * @maxLength 100
   */
  title: string;
}

export interface UpdateDivergencePointIntroductionRequestDTO {
  /**
   * @minLength 3
   * @maxLength 20000
   */
  introduction: string;
}

export interface UpdateDivergencePointIncognitoModeDTO {
  incognito_mode: boolean;
}

export interface UpdateAttachedLinkDTO {
  title?: string;
  url?: string;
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
  /** @minLength 1 */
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

export interface PageWriterPromptResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: WriterPromptResponseDTO[];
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

export interface WriterPromptResponseDTO {
  id: string;
  title: string;
  type: string;
}

export interface PageWriterAnalysisResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: WriterAnalysisResponseDTO[];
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

export interface AnsweredQuestionDTO {
  question: StatusQuestionDTO;
  answer: QuestionAnswerResponseDTO;
}

export interface StatusPointResponseEntryDTO {
  answer_id: string;
  user_id?: string;
  /** @format int32 */
  sequence_number: number;
  finalized: boolean;
  answered_questions: AnsweredQuestionDTO[];
}

export interface StatusPointResponsesDTO {
  status_point_id: string;
  /** @format int32 */
  total_responses: number;
  incognito: boolean;
  responses: StatusPointResponseEntryDTO[];
}

export interface PageStatusPointResponseEntryDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: StatusPointResponseEntryDTO[];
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

export interface IdentifiedStatusPointResponseEntryDTO {
  answer_id: string;
  user_id?: string;
  name?: string;
  /** @format int32 */
  sequence_number: number;
  finalized: boolean;
  answered_questions: AnsweredQuestionDTO[];
}

export interface PageIdentifiedStatusPointResponseEntryDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: IdentifiedStatusPointResponseEntryDTO[];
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

export interface PointSearchResultDTO {
  point_id: string;
  point_type: "DIVERGENCE" | "ESSAY" | "CONVERSATION" | "CONVERGENCE" | "NOTICE" | "MONITOR" | "STATUS";
  map_id: string;
  map_title: string;
  title?: string;
  color?: string;
  visible: boolean;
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
  tags: ProjectMemberTagResponseDTO[];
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

export interface PageProjectMemberTag {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: ProjectMemberTag[];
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

export interface CurrentUserInfoDTO {
  id: string;
  project_roles: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
  status: "PENDING_APPROVAL" | "PENDING_NDA" | "ACTIVE";
  tags: ProjectMemberTagResponseDTO[];
}

export interface ProjectOptimizedResponseDTO {
  id?: string;
  title: string;
  description?: string;
  current_user_info?: CurrentUserInfoDTO;
  users_metadata: UsersMetadataDTO;
  maps: MapItem[];
  connection_links: ConnectionLinkResponseDTO[];
  /** @format date-time */
  created_at?: string;
  lab: LabResponseDTO;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  request_nda: boolean;
  ai_enabled: boolean;
  available_tags: ProjectMemberTagResponseDTO[];
}

export interface UsersMetadataDTO {
  /** @format int32 */
  total: number;
  /** @format int32 */
  active_count: number;
  /** @format int32 */
  pending_approval_count: number;
  /** @format int32 */
  pending_nda_count: number;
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

export interface ProjectParticipationResponseDTO {
  project_role: "ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR";
  /** @format int64 */
  count: number;
}

export interface JourneyWithMapsDTO {
  id: string;
  title: string;
  maps: MapItem[];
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

export interface PageDirectConversationDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: DirectConversationDTO[];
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

export interface UnreadCountDTO {
  /** @format int32 */
  count: number;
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

export interface ChatMessageDTO {
  text: string;
  author: Author;
  /** @format date-time */
  created_at: string;
}

export interface PageChatMessageDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: ChatMessageDTO[];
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

export interface SseEmitter {
  /** @format int64 */
  timeout?: number;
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
  criteria?: (
    | DefaultCriteria
    | UserCriteria
    | ChallengingSituationDefaultCriteria
    | SubjectiveQuestionDefaultCriteria
  )[];
  name: string;
  end_time_mode: boolean;
  /** @format date-time */
  closing_date?: string;
  status: "OPEN" | "CLOSED";
  block_answer_deletion_mode: boolean;
  /** @format int32 */
  response_limit?: number;
  hide_evaluation_grade_mode: boolean;
}

export interface EssayPointEvaluationResult {
  essay_point_response_id: string;
  result?: string;
  criteria?: Criteria[];
  /** @format double */
  base_grade?: number;
  /** @format date-time */
  created_at?: string;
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

export interface EssayPointResponseEvaluationJobStatusVO {
  running: boolean;
}

export interface UserEssayPointCountResponsesVO {
  /** @format int64 */
  total: number;
}

export interface EssayPointResponsesWithoutEvalResultUntilCount {
  /** @format int64 */
  count: number;
  /** @format date-time */
  until: string;
}

export interface ExportEssayPointResponseAuthor {
  id: string;
  name: string;
  username: string;
  avatar_url?: string;
  is_assistant?: boolean;
  aux_id?: string;
  /** @uniqueItems true */
  tags?: string[];
  assistant?: boolean;
}

export interface ExportEssayPointResponseDTO {
  id?: string;
  theme?: string;
  /** @format date-time */
  created_at?: string;
  created_by?: string;
  responses?: Response[];
}

export interface Response {
  author: ExportEssayPointResponseAuthor;
  text: string;
  evaluation_result?: EssayPointEvaluationResult;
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
  /** @format date-time */
  edited_at?: string;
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
  /** @format date-time */
  until: string;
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

export interface DirectMessagePageDTO {
  content: DirectMessageDTO[];
  has_more: boolean;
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

export interface CommitteeIndicatorsDTO {
  /** @format int32 */
  assistants: number;
  /** @format int32 */
  cycles: number;
  /** @format int32 */
  answers: number;
  /** @format int32 */
  comments: number;
}

export interface CommitteePointDTO {
  id: string;
  title?: string;
}

export interface CommitteeSummaryDTO {
  id: string;
  created_at?: string;
  created_by: CommitteeAuthorDTO;
  map_id: string;
  points: CommitteePointDTO[];
  /** @format int32 */
  questions_count: number;
  assistant_names: string[];
  /** @format int32 */
  cycles: number;
  indicators: CommitteeIndicatorsDTO;
}

export interface PageCommitteeSummaryDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CommitteeSummaryDTO[];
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

export interface CanvasFieldDTO {
  key: string;
  label: string;
  hint: string;
}

export interface CanvasTypeDTO {
  canvas_type: string;
  label: string;
  fields: CanvasFieldDTO[];
}

export interface PageCanvasResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CanvasResponseDTO[];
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

export interface PageAssistantCommentResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: AssistantCommentResponseDTO[];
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
  /** @minItems 1 */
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
    export type ResponseBody = WritingStylesResponseDTO;
  }

  /**
   * No description
   * @tags writing-style-controller
   * @name UpdateWritingStyle
   * @request PUT:/v1/writing-styles/{id}
   * @secure
   * @response `200` `WritingStylesResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags status-point-answer-controller
   * @name Update
   * @request PUT:/v1/status-point/{id}/answer/{answerId}
   * @secure
   * @response `200` `StatusPointAnswerResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Update {
    export type RequestParams = {
      id: string;
      answerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AnswerStatusPointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Edit
   * @request PUT:/v1/question/summary/{questionSummaryId}
   * @secure
   * @response `200` `QuestionSummaryResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags essay-point-response-controller
   * @name GetEssayPointResponse
   * @request GET:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name UpdateEssayPointResponseResult
   * @request PUT:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
   * @secure
   * @response `200` `EssayPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateEssayPointResponseResult {
    export type RequestParams = {
      essayPointId: string;
      essayPointResponseId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateEssayPointResponseEvaluationResultDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags criteria-controller
   * @name GetCriteriaById
   * @request GET:/v1/criteria/{id}
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags convergence-point-answer-controller
   * @name UpdateConvergencePointPollAnswer
   * @request PUT:/v1/convergence-point/poll/{convergencePointId}/answer
   * @secure
   * @response `200` `ConvergencePointAnswerResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateConvergencePointPollAnswer {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PollAnswerDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ConvergencePointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags convergence-point-answer-controller
   * @name ConvergencePointPollAnswer
   * @request POST:/v1/convergence-point/poll/{convergencePointId}/answer
   * @secure
   * @response `201` `ConvergencePointAnswerResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ConvergencePointPollAnswer {
    export type RequestParams = {
      convergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PollAnswerDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags canvas-controller
   * @name UpdateContent
   * @request PUT:/v1/canvas/{id}/content
   * @secure
   * @response `200` `CanvasResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateContent {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCanvasContentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CanvasResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name GetById1
   * @request GET:/v1/behavioral-profile/{id}
   * @secure
   * @response `200` `BehavioralProfileResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags writer-controller
   * @name Analyse
   * @request POST:/v1/writer/analyse
   * @secure
   * @response `200` `WriterAnalysisResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Analyse {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = WriteAnalysisCommand;
    export type RequestHeaders = {};
    export type ResponseBody = WriterAnalysisResponseDTO;
  }

  /**
   * No description
   * @tags wordcloud-controller
   * @name Keywords
   * @request POST:/v1/wordcloud/keywords
   * @secure
   * @response `200` `(WeightedTermDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Keywords {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = WordcloudCommand;
    export type RequestHeaders = {};
    export type ResponseBody = WeightedTermDTO[];
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name Submit
   * @request POST:/v1/status-point/{id}/answer
   * @secure
   * @response `201` `StatusPointAnswerResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Submit {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AnswerStatusPointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetReplyComments
   * @request GET:/v1/question/comment/{questionCommentId}/reply
   * @secure
   * @response `200` `PageQuestionCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ReplyQuestionComment {
    export type RequestParams = {
      questionCommentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentRequestDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name DuplicateMap
   * @request POST:/v1/project/{projectId}/map/{mapId}/duplicate
   * @secure
   * @response `201` `MapResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DuplicateMap {
    export type RequestParams = {
      projectId: string;
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags project-controller
   * @name ListTags
   * @request GET:/v1/project/{id}/tags
   * @secure
   * @response `200` `PageProjectMemberTag` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListTags {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageProjectMemberTag;
  }

  /**
   * No description
   * @tags project-controller
   * @name CreateTags
   * @request POST:/v1/project/{id}/tags
   * @secure
   * @response `201` `ProjectMemberTagResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateTags {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateProjectMemberTagRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectMemberTagResponseDTO;
  }

  /**
   * No description
   * @tags project-invite-controller
   * @name GetProjectInvite
   * @request GET:/v1/project/{id}/invite
   * @secure
   * @response `200` `ProjectInviteResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags project-invite-controller
   * @name SendEmailInvitations
   * @request POST:/v1/project/{id}/invite/email
   * @secure
   * @response `201` `(EmailInvite)[]` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace SendEmailInvitations {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateInviteForEmailDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EmailInvite[];
  }

  /**
   * No description
   * @tags project-controller
   * @name GetConnectionLinks
   * @request GET:/v1/project/{id}/connection-link
   * @secure
   * @response `200` `(ConnectionLinkResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name AssignAssistant
   * @request POST:/v1/project/{id}/assistants/{assistantId}
   * @secure
   * @response `201` `AssistantResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AssignAssistant {
    export type RequestParams = {
      id: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name UnassignAssistant
   * @request DELETE:/v1/project/{id}/assistants/{assistantId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UnassignAssistant {
    export type RequestParams = {
      id: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetJourneysByIds
   * @request POST:/v1/project/users/get-by-journey-ids
   * @secure
   * @response `200` `(ProjectMemberResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags status-point-controller
   * @name Create
   * @request POST:/v1/map/{mapId}/status-point
   * @secure
   * @response `201` `StatusPointResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Create {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateStatusPointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name Generate
   * @request POST:/v1/map/{mapId}/status-point/generate
   * @secure
   * @response `200` `GenerateStatusResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Generate {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = GenerateStatusRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = GenerateStatusResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name Fix
   * @request POST:/v1/map/{mapId}/status-point/fix
   * @secure
   * @response `200` `GenerateStatusResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Fix {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = FixStatusYamlRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = GenerateStatusResponseDTO;
  }

  /**
   * No description
   * @tags notice-point-controller
   * @name CreateNoticePoint
   * @request POST:/v1/map/{mapId}/notice-point
   * @secure
   * @response `201` `NoticePointResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags direct-message-controller
   * @name List
   * @request GET:/v1/journey/{journeyId}/direct-conversations
   * @secure
   * @response `200` `PageDirectConversationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace List {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDirectConversationDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name OpenDirectMessage
   * @request POST:/v1/journey/{journeyId}/direct-conversations
   * @secure
   * @response `200` `DirectConversationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace OpenDirectMessage {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = OpenDirectConversationDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DirectConversationDTO;
  }

  /**
   * No description
   * @tags journey-chat-controller
   * @name CreateOrGetJourneyChat
   * @request POST:/v1/journey-chat
   * @secure
   * @response `201` `JourneyChatResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateOrGetJourneyChat {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateJourneyChatDTO;
    export type RequestHeaders = {};
    export type ResponseBody = JourneyChatResponseDTO;
  }

  /**
   * No description
   * @tags journey-chat-controller
   * @name AddMessage
   * @request POST:/v1/journey-chat/journey/{journeyId}/message
   * @secure
   * @response `200` `JourneyChatResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddMessage {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AddMessageDTO;
    export type RequestHeaders = {};
    export type ResponseBody = JourneyChatResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name GetEssayPointResponses
   * @request GET:/v1/essay-point/{essayPointId}/responses
   * @secure
   * @response `200` `(EssayPointResponsesGroupedByParent)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags divergence-point-controller
   * @name GetQuestionsDivergencePointById
   * @request GET:/v1/divergence-point/{divergencePointId}/question
   * @secure
   * @response `200` `DivergencePointQuestionResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags divergence-point-controller
   * @name AddQuestion
   * @request POST:/v1/divergence-point/{divergencePointId}/question
   * @secure
   * @response `201` `DivergencePointResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddQuestion {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DivergencePointQuestionRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetDebateSummary
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
   * @secure
   * @response `200` `QuestionCommentLLMSummarysResultResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name Create1
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
   * @secure
   * @response `201` `GPTQuestionSummaryResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Create1 {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateParentComment {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name CreateReplyCommentWithAssistance
   * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/{questionCommentId}/reply/assisted/{assistantId}
   * @secure
   * @response `201` `QuestionCommentResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateReplyCommentWithAssistance {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      questionCommentId: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentRequestDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateParentCommentWithAssistance {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
      assistantId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentRequestDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags direct-message-controller
   * @name MarkRead
   * @request POST:/v1/direct-conversations/{id}/read
   * @secure
   * @response `200` `DirectConversationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace MarkRead {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DirectConversationDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name Messages
   * @request GET:/v1/direct-conversations/{id}/messages
   * @secure
   * @response `200` `DirectMessagePageDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Messages {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      before?: string;
      /**
       * @format int32
       * @default 30
       */
      size?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DirectMessagePageDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name Send
   * @request POST:/v1/direct-conversations/{id}/messages
   * @secure
   * @response `201` `DirectMessageDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Send {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = SendDirectMessageDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DirectMessageDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name GetAll
   * @request GET:/v1/criteria
   * @secure
   * @response `200` `PageCriteriaResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags committee-controller
   * @name Save
   * @request POST:/v1/committee/result
   * @secure
   * @response `201` `CommitteeResponseDTO` Created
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
    export type RequestBody = CommitteeCommand;
    export type RequestHeaders = {};
    export type ResponseBody = CommitteeResponseDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name GetAllCheckpointCommentsByCheckpointId
   * @request GET:/v1/checkpoint/{id}/comment
   * @secure
   * @response `200` `PageCheckpointCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags canvas-controller
   * @name Generate1
   * @request POST:/v1/canvas/generate
   * @secure
   * @response `200` `CanvasResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Generate1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CanvasCommand;
    export type RequestHeaders = {};
    export type ResponseBody = CanvasResponseDTO;
  }

  /**
   * No description
   * @tags behavioral-profile-controller
   * @name GetAllWritingStyles1
   * @request GET:/v1/behavioral-profile
   * @secure
   * @response `200` `PageBehavioralProfileResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllAssistants {
    export type RequestParams = {};
    export type RequestQuery = {
      journeyId?: string;
      labId?: string;
      /** @default "ALL" */
      type?: "PUBLIC" | "PRIVATE" | "ALL" | "JOURNEY" | "LAB" | "PRIVATE_AND_LAB";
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags assistant-controller
   * @name IncrementUseCount
   * @request POST:/v1/assistants/{id}/use
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace IncrementUseCount {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssistantUseRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name Like
   * @request POST:/v1/assistants/{id}/like
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Like {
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
   * @name Unlike
   * @request DELETE:/v1/assistants/{id}/like
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Unlike {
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
   * @tags assistant-comment-controller
   * @name AddComment
   * @request POST:/v1/assistants/{id}/comment
   * @secure
   * @response `201` `AssistantCommentResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddComment {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssistantCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantCommentResponseDTO;
  }

  /**
   * No description
   * @tags applet-controller
   * @name CreateApplet
   * @request POST:/v1/applet/create
   * @secure
   * @response `201` `AppletResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags status-point-controller
   * @name UpdateVisibility
   * @request PATCH:/v1/status-point/{id}/visibility
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateVisibility {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name EnableShareResults
   * @request PATCH:/v1/status-point/{id}/share-results/enable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableShareResults {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name DisableShareResults
   * @request PATCH:/v1/status-point/{id}/share-results/disable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableShareResults {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name Open
   * @request PATCH:/v1/status-point/{id}/open
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Open {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name UpdateName
   * @request PATCH:/v1/status-point/{id}/name
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateName {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStatusPointNameDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name EnableMultipleAnswers
   * @request PATCH:/v1/status-point/{id}/multiple-answers/enable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableMultipleAnswers {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name DisableMultipleAnswers
   * @request PATCH:/v1/status-point/{id}/multiple-answers/disable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableMultipleAnswers {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name EnableIncognitoMode
   * @request PATCH:/v1/status-point/{id}/incognito-mode/enable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableIncognitoMode {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name DisableIncognitoMode
   * @request PATCH:/v1/status-point/{id}/incognito-mode/disable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableIncognitoMode {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name UpdateClosingDate
   * @request PATCH:/v1/status-point/{id}/closing-date
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateClosingDate {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStatusClosingDateDTO;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name DisableClosingDate
   * @request PATCH:/v1/status-point/{id}/closing-date/disable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableClosingDate {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name Close
   * @request PATCH:/v1/status-point/{id}/close
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Close {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name EnableBlockAnswerDeletion
   * @request PATCH:/v1/status-point/{id}/block-answer-deletion/enable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableBlockAnswerDeletion {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name DisableBlockAnswerDeletion
   * @request PATCH:/v1/status-point/{id}/block-answer-deletion/disable
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableBlockAnswerDeletion {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags question-summary-controller
   * @name Reduce
   * @request PATCH:/v1/question/summary/{questionSummaryId}/reduce
   * @secure
   * @response `200` `QuestionSummaryResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name ApplyTags
   * @request PATCH:/v1/project/{id}/user/{userId}/tags/apply
   * @secure
   * @response `200` `ProjectResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ApplyTags {
    export type RequestParams = {
      id: string;
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ProjectMemberSetTagRequestDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name GetDivergencePointById
   * @request GET:/v1/monitor-point/{monitorPointId}
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name UpdateMonitorPointInfo
   * @request PATCH:/v1/monitor-point/{monitorPointId}
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateMonitorPointInfo {
    export type RequestParams = {
      monitorPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMonitorPointRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO;
  }

  /**
   * No description
   * @tags monitor-point-controller
   * @name UpdateDivergencePointVisibility
   * @request PATCH:/v1/monitor-point/{monitorPointId}/visibility
   * @secure
   * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags map-controller
   * @name UpdatePointPosition
   * @request PATCH:/v1/map/{mapId}/point/{pointId}/position
   * @secure
   * @response `200` `MapResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdatePointPosition {
    export type RequestParams = {
      mapId: string;
      pointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePointPositionDTO;
    export type RequestHeaders = {};
    export type ResponseBody = MapResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name UpdateEssayPointVisibility
   * @request PATCH:/v1/essay-point/{essayPointId}/visibility
   * @secure
   * @response `200` `EssayPointDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags essay-point-controller
   * @name EnableSingleShotMode
   * @request PATCH:/v1/essay-point/{essayPointId}/single-shot-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableSingleShotMode {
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
   * @name DisableSingleShotMode
   * @request PATCH:/v1/essay-point/{essayPointId}/single-shot-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableSingleShotMode {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EvaluateAllResponse {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {
      /** @format date-time */
      until?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableMultipleResponseMode
   * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/enable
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
  export namespace EnableMultipleResponseMode {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = EssayPointResponseLimitDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name DisableMultipleResponseMode
   * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableMultipleResponseMode {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name EnableIncognitoMode1
   * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableIncognitoMode1 {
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
   * @name DisableIncognitoMode1
   * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableIncognitoMode1 {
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
   * @name EnableHideEvaluationGradeMode
   * @request PATCH:/v1/essay-point/{essayPointId}/hide-evaluation-grade-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableHideEvaluationGradeMode {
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
   * @name DisableHideEvaluationGradeMode
   * @request PATCH:/v1/essay-point/{essayPointId}/hide-evaluation-grade-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableHideEvaluationGradeMode {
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
   * @name EnableEndTimeMode
   * @request PATCH:/v1/essay-point/{essayPointId}/end-time-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableEndTimeMode {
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
   * @name DisableEndTimeMode
   * @request PATCH:/v1/essay-point/{essayPointId}/end-time-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableEndTimeMode {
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
   * @name UpdateClosingDate1
   * @request PATCH:/v1/essay-point/{essayPointId}/closing-date
   * @secure
   * @response `200` `EssayPointDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateClosingDate1 {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateEssayPointDTO;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name EnableBlockAnswerDeletionMode
   * @request PATCH:/v1/essay-point/{essayPointId}/block-answer-deletion-mode/enable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableBlockAnswerDeletionMode {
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
   * @name DisableBlockAnswerDeletionMode
   * @request PATCH:/v1/essay-point/{essayPointId}/block-answer-deletion-mode/disable
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableBlockAnswerDeletionMode {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name UpdateDivergencePointToolReference
   * @request PATCH:/v1/divergence-point/{divergencePointId}/tool/references
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDivergencePointToolReference {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSingleReferenceDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateDivergencePointTitle
   * @request PATCH:/v1/divergence-point/{divergencePointId}/title
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDivergencePointTitle {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDivergencePointTitleRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name DeleteDivergencePointQuestion
   * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteDivergencePointQuestion {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateDivergencePointQuestion
   * @request PATCH:/v1/divergence-point/{divergencePointId}/question/{questionId}
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDivergencePointQuestion {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DivergencePointQuestionRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateDivergencePointIntroduction
   * @request PATCH:/v1/divergence-point/{divergencePointId}/introduction
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDivergencePointIntroduction {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDivergencePointIntroductionRequestDTO;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name DeleteAttachedLink
   * @request DELETE:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags divergence-point-controller
   * @name UpdateAttachedLink
   * @request PATCH:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
   * @secure
   * @response `200` `AttachedLinkResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateAttachedLink {
    export type RequestParams = {
      divergencePointId: string;
      attachedLinkId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAttachedLinkDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AttachedLinkResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name UpdateApprovedStatus
   * @request PATCH:/v1/divergence-point/{divergencePointId}/approved
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags question-comment-controller
   * @name UpdateDivergencePointComment
   * @request PATCH:/v1/divergence-point/comment/{commentId}
   * @secure
   * @response `200` `QuestionCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateDivergencePointComment {
    export type RequestParams = {
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = QuestionCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = QuestionCommentResponseDTO;
  }

  /**
   * No description
   * @tags criteria-controller
   * @name RemoveSharedLabId
   * @request PATCH:/v1/criteria/{id}/unshare-lab
   * @secure
   * @response `200` `CriteriaResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name RemoveSharedJourneyId
   * @request PATCH:/v1/assistants/{id}/unshare-journey
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveSharedJourneyId {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      journeyId: string;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name AddSharedJourneyId
   * @request PATCH:/v1/assistants/{id}/share-journey
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddSharedJourneyId {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      journeyId: string;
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name EnableSharedJourney
   * @request PATCH:/v1/assistants/{id}/enable-share-journey
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace EnableSharedJourney {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name ShareByLink
   * @request PATCH:/v1/assistants/{id}/enable-share-by-link
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ShareByLink {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name DisableSharedJourney
   * @request PATCH:/v1/assistants/{id}/disable-share-journey
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DisableSharedJourney {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags assistant-controller
   * @name UnshareByLink
   * @request PATCH:/v1/assistants/{id}/disable-share-by-link
   * @secure
   * @response `200` `AssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UnshareByLink {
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
   * @tags assistant-comment-controller
   * @name DeleteComment
   * @request DELETE:/v1/assistants/{assistantId}/comment/{commentId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteComment {
    export type RequestParams = {
      assistantId: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assistant-comment-controller
   * @name UpdateComment
   * @request PATCH:/v1/assistants/{assistantId}/comment/{commentId}
   * @secure
   * @response `200` `AssistantCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateComment {
    export type RequestParams = {
      assistantId: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AssistantCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantCommentResponseDTO;
  }

  /**
   * No description
   * @tags writer-controller
   * @name ListPromptCatalog
   * @request GET:/v1/writer/prompt-catalog
   * @secure
   * @response `200` `PageWriterPromptResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListPromptCatalog {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageWriterPromptResponseDTO;
  }

  /**
   * No description
   * @tags writer-controller
   * @name GetAnalysis
   * @request GET:/v1/writer/analyse/{id}
   * @secure
   * @response `200` `WriterAnalysisResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAnalysis {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WriterAnalysisResponseDTO;
  }

  /**
   * No description
   * @tags writer-controller
   * @name DeleteAnalysis
   * @request DELETE:/v1/writer/analyse/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteAnalysis {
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
   * @tags writer-controller
   * @name ListAnalysesByJourney
   * @request GET:/v1/writer/analyse/journey/{journeyId}
   * @secure
   * @response `200` `PageWriterAnalysisResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListAnalysesByJourney {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageWriterAnalysisResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name GetById3
   * @request GET:/v1/status-point/{id}
   * @secure
   * @response `200` `StatusPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetById3 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponseDTO;
  }

  /**
   * No description
   * @tags status-point-controller
   * @name Delete1
   * @request DELETE:/v1/status-point/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Delete1 {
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
   * @tags status-point-answer-controller
   * @name AnsweredQuestions
   * @request GET:/v1/status-point/{id}/answer/{answerId}/answered-questions
   * @secure
   * @response `200` `(AnsweredQuestionDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AnsweredQuestions {
    export type RequestParams = {
      id: string;
      answerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AnsweredQuestionDTO[];
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name Responses
   * @request GET:/v1/status-point/{id}/answer/responses
   * @secure
   * @response `200` `StatusPointResponsesDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Responses {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointResponsesDTO;
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name ResponsesPage
   * @request GET:/v1/status-point/{id}/answer/responses/page
   * @secure
   * @response `200` `PageStatusPointResponseEntryDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ResponsesPage {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageStatusPointResponseEntryDTO;
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name IdentifiedResponses
   * @request GET:/v1/status-point/{id}/answer/responses/identified
   * @secure
   * @response `200` `PageIdentifiedStatusPointResponseEntryDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace IdentifiedResponses {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageIdentifiedStatusPointResponseEntryDTO;
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name GetAllForUser
   * @request GET:/v1/status-point/{id}/answer/me
   * @secure
   * @response `200` `(StatusPointAnswerResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllForUser {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointAnswerResponseDTO[];
  }

  /**
   * No description
   * @tags status-point-answer-controller
   * @name GetLatest
   * @request GET:/v1/status-point/{id}/answer/me/latest
   * @secure
   * @response `200` `StatusPointAnswerResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetLatest {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StatusPointAnswerResponseDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name SearchPoints
   * @request GET:/v1/project/{projectId}/point/search
   * @secure
   * @response `200` `(PointSearchResultDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace SearchPoints {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {
      query: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PointSearchResultDTO[];
  }

  /**
   * No description
   * @tags project-controller
   * @name ListOfTheMostInfluentialUsers
   * @request GET:/v1/project/{projectId}/influential-users
   * @secure
   * @response `200` `(AuthorScoreDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name GetProjectByIdOptimized
   * @request GET:/v1/project/{id}/optimized
   * @secure
   * @response `200` `ProjectOptimizedResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetProjectByIdOptimized {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProjectOptimizedResponseDTO;
  }

  /**
   * No description
   * @tags project-controller
   * @name GetCommentEngagementByMap
   * @request GET:/v1/project/{id}/map-engagement
   * @secure
   * @response `200` `(MapStatisticsVO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags project-controller
   * @name ListAssignedAssistants
   * @request GET:/v1/project/{id}/assistants
   * @secure
   * @response `200` `PageAssistantResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListAssignedAssistants {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageAssistantResponseDTO;
  }

  /**
   * No description
   * @tags project-user-controller
   * @name GetUserProjectParticipation
   * @request GET:/v1/project/user/{userId}/participation
   * @secure
   * @response `200` `(ProjectParticipationResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags project-controller
   * @name GetJourneysWithMapsByUser
   * @request GET:/v1/project/user/{userId}/journeys-with-maps
   * @secure
   * @response `200` `(JourneyWithMapsDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetJourneysWithMapsByUser {
    export type RequestParams = {
      userId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneyWithMapsDTO[];
  }

  /**
   * No description
   * @tags project-user-controller
   * @name GetMeProjectParticipation
   * @request GET:/v1/project/user/me/participation
   * @secure
   * @response `200` `(ProjectParticipationResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name GetStatus
   * @request GET:/v1/monitor-point/{monitorPointId}/status/{statusId}
   * @secure
   * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name GetAllMap
   * @request GET:/v1/map/{mapId}/content
   * @secure
   * @response `200` `object` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllMap {
    export type RequestParams = {
      mapId: string;
    };
    export type RequestQuery = {
      lang?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {
      /** @default "application/json" */
      Accept?: string;
    };
    export type ResponseBody = object;
  }

  /**
   * No description
   * @tags map-controller
   * @name GetMapWordCloud
   * @request GET:/v1/map/{id}/word-cloud
   * @secure
   * @response `200` `WordCloudResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags direct-message-controller
   * @name Group
   * @request GET:/v1/journey/{journeyId}/group-conversation
   * @secure
   * @response `200` `DirectConversationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Group {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DirectConversationDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name UnreadCount
   * @request GET:/v1/journey/{journeyId}/direct-conversations/unread-count
   * @secure
   * @response `200` `UnreadCountDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UnreadCount {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UnreadCountDTO;
  }

  /**
   * No description
   * @tags journey-summary-controller
   * @name FindAll
   * @request GET:/v1/journey/summary
   * @secure
   * @response `200` `PageJourneySummaryDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags journey-chat-controller
   * @name GetJourneyChatByJourneyId
   * @request GET:/v1/journey-chat/journey/{journeyId}
   * @secure
   * @response `200` `JourneyChatResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetJourneyChatByJourneyId {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = JourneyChatResponseDTO;
  }

  /**
   * No description
   * @tags journey-chat-controller
   * @name GetMessagesByJourneyId
   * @request GET:/v1/journey-chat/journey/{journeyId}/messages
   * @secure
   * @response `200` `PageChatMessageDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMessagesByJourneyId {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageChatMessageDTO;
  }

  /**
   * No description
   * @tags journey-chat-controller
   * @name SubscribeToJourneyChatEvents
   * @request GET:/v1/journey-chat/journey/{journeyId}/events
   * @secure
   * @response `200` `SseEmitter` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace SubscribeToJourneyChatEvents {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SseEmitter;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name GetEssayPoint
   * @request GET:/v1/essay-point/{essayPointId}
   * @secure
   * @response `200` `EssayPointDetailDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name GetEssayPointResponsesEvaluationJobStatus
   * @request GET:/v1/essay-point/{essayPointId}/responses/job/status
   * @secure
   * @response `200` `EssayPointResponseEvaluationJobStatusVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetEssayPointResponsesEvaluationJobStatus {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseEvaluationJobStatusVO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name CountResponses
   * @request GET:/v1/essay-point/{essayPointId}/responses/count
   * @secure
   * @response `200` `UserEssayPointCountResponsesVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags essay-point-response-controller
   * @name CountAllUnevaluatedResponsesResult
   * @request GET:/v1/essay-point/{essayPointId}/responses/all/unevaluated/count
   * @secure
   * @response `200` `EssayPointResponsesWithoutEvalResultUntilCount` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CountAllUnevaluatedResponsesResult {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponsesWithoutEvalResultUntilCount;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name GetUserRemainingAnswerCount
   * @request GET:/v1/essay-point/{essayPointId}/me/remaining-answers
   * @secure
   * @response `200` `EssayPointResponseLimitDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUserRemainingAnswerCount {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointResponseLimitDTO;
  }

  /**
   * No description
   * @tags essay-point-response-controller
   * @name ExportEssayPointResponse
   * @request GET:/v1/essay-point/{essayPointId}/export
   * @secure
   * @response `200` `ExportEssayPointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ExportEssayPointResponse {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ExportEssayPointResponseDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GetDivergencePointById1
   * @request GET:/v1/divergence-point/{divergencePointId}
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags question-comment-controller
   * @name GetContentComments
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/content
   * @secure
   * @response `200` `QuestionCommentContentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetCommentsByQuestionIdGroupedByQuestionReport {
    export type RequestParams = {
      divergencePointId: string;
      questionId: string;
    };
    export type RequestQuery = {
      orderBy?: "NEWEST" | "MOST_LIKED" | "MOST_COMMENTED";
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CommentsByQuestionVO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name GetMyContributionInDivergencePoint
   * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/my-contributions
   * @secure
   * @response `200` `CommentsByQuestionVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMyContributionInDivergencePoint {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags direct-message-controller
   * @name GetMessage
   * @request GET:/v1/direct-messages/{id}
   * @secure
   * @response `200` `DirectMessageDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetMessage {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DirectMessageDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name GetDirectMessage
   * @request GET:/v1/direct-conversations/{id}
   * @secure
   * @response `200` `DirectConversationDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetDirectMessage {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DirectConversationDTO;
  }

  /**
   * No description
   * @tags direct-message-controller
   * @name DeleteDirectMessage
   * @request DELETE:/v1/direct-conversations/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteDirectMessage {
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
   * @name GetSubjectiveQuestionCriteria
   * @request GET:/v1/criteria/default/subjective-question
   * @secure
   * @response `200` `PageCriteriaResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags committee-controller
   * @name GetById4
   * @request GET:/v1/committee/result/{id}
   * @secure
   * @response `200` `CommitteeResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetById4 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CommitteeResponseDTO;
  }

  /**
   * No description
   * @tags committee-controller
   * @name Delete2
   * @request DELETE:/v1/committee/result/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Delete2 {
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
   * @tags committee-controller
   * @name ListByJourney
   * @request GET:/v1/committee/result/journey/{journeyId}
   * @secure
   * @response `200` `PageCommitteeSummaryDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListByJourney {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCommitteeSummaryDTO;
  }

  /**
   * No description
   * @tags checkpoint-comment-controller
   * @name GetAllReplyCheckpointCommentsByParentId
   * @request GET:/v1/checkpoint/comment/{parentId}/reply
   * @secure
   * @response `200` `PageCheckpointCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags canvas-controller
   * @name GetById5
   * @request GET:/v1/canvas/{id}
   * @secure
   * @response `200` `CanvasResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetById5 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CanvasResponseDTO;
  }

  /**
   * No description
   * @tags canvas-controller
   * @name ListTypes
   * @request GET:/v1/canvas/types
   * @secure
   * @response `200` `(CanvasTypeDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListTypes {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CanvasTypeDTO[];
  }

  /**
   * No description
   * @tags canvas-controller
   * @name ListByJourney1
   * @request GET:/v1/canvas/journey/{journeyId}
   * @secure
   * @response `200` `PageCanvasResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListByJourney1 {
    export type RequestParams = {
      journeyId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCanvasResponseDTO;
  }

  /**
   * No description
   * @tags assistant-comment-controller
   * @name GetComments
   * @request GET:/v1/assistants/{id}/comments
   * @secure
   * @response `200` `PageAssistantCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetComments {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageAssistantCommentResponseDTO;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetWritingStyles
   * @request GET:/v1/assistants/writing-styles
   * @secure
   * @response `200` `(WritingStylesResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name CheckPublicAssistants
   * @request GET:/v1/assistants/author/{authorId}/check-public/internal
   * @secure
   * @response `200` `boolean` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CheckPublicAssistants {
    export type RequestParams = {
      authorId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = boolean;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name CheckPublicAssistants1
   * @request GET:/v1/assistants/createdby/{authorId}/check-public/internal
   * @secure
   * @response `200` `boolean` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CheckPublicAssistants1 {
    export type RequestParams = {
      authorId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = boolean;
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetAllPublicAssistants
   * @request GET:/v1/assistants/author/{authorId}
   * @secure
   * @response `200` `(AssistantResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllPublicAssistants {
    export type RequestParams = {
      authorId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssistantResponseDTO[];
  }

  /**
   * No description
   * @tags assistant-controller
   * @name GetAllPublicAssistants1
   * @request GET:/v1/assistants/createdby/{authorId}
   * @secure
   * @response `200` `(AssistantResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllPublicAssistants1 {
    export type RequestParams = {
      authorId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name Delete3
   * @request DELETE:/v1/question/gptsummary/{questionSummaryId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Delete3 {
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name RemoveTags
   * @request DELETE:/v1/project/{id}/tags/{tagId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveTags {
    export type RequestParams = {
      id: string;
      tagId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags project-controller
   * @name RemoveConnectionLink
   * @request DELETE:/v1/project/{id}/connection-link/{connectionLinkId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name DeleteComment1
   * @request DELETE:/v1/monitor-point/comments/{id}
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteComment1 {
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
   * @tags divergence-point-controller
   * @name DeleteDivergencePointToolReference
   * @request DELETE:/v1/divergence-point/{divergencePointId}/tool/references/{index}
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteDivergencePointToolReference {
    export type RequestParams = {
      divergencePointId: string;
      /** @format int32 */
      index: number;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }

  /**
   * No description
   * @tags question-comment-controller
   * @name DeleteDebateSummary
   * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary/{id}
   * @secure
   * @response `202` `void` Accepted
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags checkpoint-comment-controller
   * @name DeleteCheckpointCommentById
   * @request DELETE:/v1/checkpoint/comment/{commentId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @name Generate2
   * @request POST:/gpt/learn
   * @secure
   * @response `200` `GptLearnResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Generate2 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GptLearnDTO;
    export type RequestHeaders = {};
    export type ResponseBody = GptLearnResponseDTO;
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
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/projects",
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
 * @title Strateegia Projects - Api Documentation
 * @version 2.9.4
 * @license
 * @baseUrl https://api.strateegia.digital/projects
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to projects of the strateegia.digital platform
 */
export class Projects<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags writing-style-controller
     * @name GetById
     * @request GET:/v1/writing-styles/{id}
     * @secure
     * @response `200` `WritingStylesResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById: (id: string, params: RequestParams = {}) =>
      this.request<WritingStylesResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateWritingStyle: (id: string, data: UpdateWritingStyleDTO, params: RequestParams = {}) =>
      this.request<WritingStylesResponseDTO, void>({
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
     * @tags status-point-answer-controller
     * @name Update
     * @request PUT:/v1/status-point/{id}/answer/{answerId}
     * @secure
     * @response `200` `StatusPointAnswerResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    update: (id: string, answerId: string, data: AnswerStatusPointDTO, params: RequestParams = {}) =>
      this.request<StatusPointAnswerResponseDTO, void>({
        path: `/v1/status-point/${id}/answer/${answerId}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    edit: (questionSummaryId: string, data: UpdateQuestionSummaryDTO, params: RequestParams = {}) =>
      this.request<QuestionSummaryResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    delete: (questionSummaryId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectById: (id: string, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateProjectInfo: (id: string, data: UpdateProjectDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteProject: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getNoticePointById: (id: string, params: RequestParams = {}) =>
      this.request<NoticePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateNoticePoint: (id: string, data: UpdateNoticePointDTO, params: RequestParams = {}) =>
      this.request<NoticePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteNoticePoint: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMapById: (id: string, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateMap: (id: string, data: CreateOrUpdateMapDTO, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteMap: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/map/${id}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEssayPointResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name UpdateEssayPointResponseResult
     * @request PUT:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
     * @secure
     * @response `200` `EssayPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateEssayPointResponseResult: (
      essayPointId: string,
      essayPointResponseId: string,
      data: UpdateEssayPointResponseEvaluationResultDTO,
      params: RequestParams = {},
    ) =>
      this.request<EssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/responses/${essayPointResponseId}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCriteriaById: (id: string, params: RequestParams = {}) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateCriteria: (id: string, data: CreateCriteriaRequestDTO, params: RequestParams = {}) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteCriteriaById: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    closeConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateConvergencePointAnswer: (
      convergencePointId: string,
      data: AnswerConvergencePointDTO,
      params: RequestParams = {},
    ) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    answerConvergencePoint: (convergencePointId: string, data: AnswerConvergencePointDTO, params: RequestParams = {}) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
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
     * @tags convergence-point-answer-controller
     * @name UpdateConvergencePointPollAnswer
     * @request PUT:/v1/convergence-point/poll/{convergencePointId}/answer
     * @secure
     * @response `200` `ConvergencePointAnswerResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateConvergencePointPollAnswer: (convergencePointId: string, data: PollAnswerDTO, params: RequestParams = {}) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/poll/${convergencePointId}/answer`,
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
     * @name ConvergencePointPollAnswer
     * @request POST:/v1/convergence-point/poll/{convergencePointId}/answer
     * @secure
     * @response `201` `ConvergencePointAnswerResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    convergencePointPollAnswer: (convergencePointId: string, data: PollAnswerDTO, params: RequestParams = {}) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/poll/${convergencePointId}/answer`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCheckpointById: (id: string, params: RequestParams = {}) =>
      this.request<CheckpointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateCheckpoint: (id: string, data: UpdateCheckpointDTO, params: RequestParams = {}) =>
      this.request<CheckpointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteCheckpointById: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    closeCheckpointById: (id: string, params: RequestParams = {}) =>
      this.request<CheckpointResponseDTO, void>({
        path: `/v1/checkpoint/${id}/close`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags canvas-controller
     * @name UpdateContent
     * @request PUT:/v1/canvas/{id}/content
     * @secure
     * @response `200` `CanvasResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateContent: (id: string, data: UpdateCanvasContentDTO, params: RequestParams = {}) =>
      this.request<CanvasResponseDTO, void>({
        path: `/v1/canvas/${id}/content`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById1: (id: string, params: RequestParams = {}) =>
      this.request<BehavioralProfileResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateWritingStyle1: (id: string, data: UpdateBehavioralProfileDTO, params: RequestParams = {}) =>
      this.request<BehavioralProfileResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById2: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateAssistant: (id: string, data: AssistantDTO, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteById: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateApplet: (id: string, data: UpdateAppletDTO, params: RequestParams = {}) =>
      this.request<AppletResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteApplet: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllWritingStyles: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageWritingStylesResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createWritingStyle: (data: CreateWritingStyleDTO, params: RequestParams = {}) =>
      this.request<WritingStylesResponseDTO, void>({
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
     * @tags writer-controller
     * @name Analyse
     * @request POST:/v1/writer/analyse
     * @secure
     * @response `200` `WriterAnalysisResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    analyse: (data: WriteAnalysisCommand, params: RequestParams = {}) =>
      this.request<WriterAnalysisResponseDTO, void>({
        path: `/v1/writer/analyse`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags wordcloud-controller
     * @name Keywords
     * @request POST:/v1/wordcloud/keywords
     * @secure
     * @response `200` `(WeightedTermDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    keywords: (data: WordcloudCommand, params: RequestParams = {}) =>
      this.request<WeightedTermDTO[], void>({
        path: `/v1/wordcloud/keywords`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name Submit
     * @request POST:/v1/status-point/{id}/answer
     * @secure
     * @response `201` `StatusPointAnswerResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    submit: (id: string, data: AnswerStatusPointDTO, params: RequestParams = {}) =>
      this.request<StatusPointAnswerResponseDTO, void>({
        path: `/v1/status-point/${id}/answer`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getReplyComments: (
      questionCommentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageQuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    replyQuestionComment: (questionCommentId: string, data: QuestionCommentRequestDTO, params: RequestParams = {}) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addCommentAgreement: (questionCommentId: string, params: RequestParams = {}) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeCommentAgreement: (questionCommentId: string, params: RequestParams = {}) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<ProjectsGroupedByLabVO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createProject: (data: CreateProjectDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createMap: (projectId: string, data: CreateOrUpdateMapDTO, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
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
     * @name DuplicateMap
     * @request POST:/v1/project/{projectId}/map/{mapId}/duplicate
     * @secure
     * @response `201` `MapResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    duplicateMap: (projectId: string, mapId: string, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
        path: `/v1/project/${projectId}/map/${mapId}/duplicate`,
        method: "POST",
        secure: true,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createMapsByTemplate: (projectId: string, data: CreateMapByTemplateDTO, params: RequestParams = {}) =>
      this.request<MapResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addMember: (id: string, data: AddProjectUsersDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addMeToProject: (id: string, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/me`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name ListTags
     * @request GET:/v1/project/{id}/tags
     * @secure
     * @response `200` `PageProjectMemberTag` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listTags: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageProjectMemberTag, void>({
        path: `/v1/project/${id}/tags`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name CreateTags
     * @request POST:/v1/project/{id}/tags
     * @secure
     * @response `201` `ProjectMemberTagResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createTags: (id: string, data: CreateProjectMemberTagRequestDTO, params: RequestParams = {}) =>
      this.request<ProjectMemberTagResponseDTO, void>({
        path: `/v1/project/${id}/tags`,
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
     * @name GetProjectInvite
     * @request GET:/v1/project/{id}/invite
     * @secure
     * @response `200` `ProjectInviteResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectInvite: (id: string, params: RequestParams = {}) =>
      this.request<ProjectInviteResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createProjectInvite: (id: string, params: RequestParams = {}) =>
      this.request<ProjectInviteResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteProject1: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateProjectInvite: (id: string, data: UpdateProjectInviteDTO, params: RequestParams = {}) =>
      this.request<ProjectInviteResponseDTO, void>({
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
     * @tags project-invite-controller
     * @name SendEmailInvitations
     * @request POST:/v1/project/{id}/invite/email
     * @secure
     * @response `201` `(EmailInvite)[]` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    sendEmailInvitations: (id: string, data: CreateInviteForEmailDTO, params: RequestParams = {}) =>
      this.request<EmailInvite[], void>({
        path: `/v1/project/${id}/invite/email`,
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
     * @name GetConnectionLinks
     * @request GET:/v1/project/{id}/connection-link
     * @secure
     * @response `200` `(ConnectionLinkResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getConnectionLinks: (id: string, params: RequestParams = {}) =>
      this.request<ConnectionLinkResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createConnectionLink: (id: string, data: CreateConnectionLinkDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @name AssignAssistant
     * @request POST:/v1/project/{id}/assistants/{assistantId}
     * @secure
     * @response `201` `AssistantResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    assignAssistant: (id: string, assistantId: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/project/${id}/assistants/${assistantId}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name UnassignAssistant
     * @request DELETE:/v1/project/{id}/assistants/{assistantId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unassignAssistant: (id: string, assistantId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/project/${id}/assistants/${assistantId}`,
        method: "DELETE",
        secure: true,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getJourneysByIds: (data: GetJourneyUsersDTO, params: RequestParams = {}) =>
      this.request<ProjectMemberResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addMember1: (code: string, params: RequestParams = {}) =>
      this.request<ProjectInviteUserResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addCommentAgreement1: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeCommentAgreement1: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createMonitorPointStatusComment: (
      monitorPointId: string,
      monitorPointStatusId: string,
      data: CreateMonitorPointStatusCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<MonitorPointStatusCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    analyseMonitorPoint: (monitorPointId: string, data: MonitorPointAnalysisRequestDTO, params: RequestParams = {}) =>
      this.request<MonitorPointAnalysisResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addCommentAgreement2: (id: string, params: RequestParams = {}) =>
      this.request<MonitorPointStatusCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeCommentAgreement2: (id: string, params: RequestParams = {}) =>
      this.request<MonitorPointStatusCommentResponseDTO, void>({
        path: `/v1/monitor-point/comments/${id}/agreement`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Create
     * @request POST:/v1/map/{mapId}/status-point
     * @secure
     * @response `201` `StatusPointResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    create: (mapId: string, data: CreateStatusPointDTO, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/map/${mapId}/status-point`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Generate
     * @request POST:/v1/map/{mapId}/status-point/generate
     * @secure
     * @response `200` `GenerateStatusResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generate: (mapId: string, data: GenerateStatusRequestDTO, params: RequestParams = {}) =>
      this.request<GenerateStatusResponseDTO, void>({
        path: `/v1/map/${mapId}/status-point/generate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Fix
     * @request POST:/v1/map/{mapId}/status-point/fix
     * @secure
     * @response `200` `GenerateStatusResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    fix: (mapId: string, data: FixStatusYamlRequestDTO, params: RequestParams = {}) =>
      this.request<GenerateStatusResponseDTO, void>({
        path: `/v1/map/${mapId}/status-point/fix`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createNoticePoint: (mapId: string, data: CreateNoticePointDTO, params: RequestParams = {}) =>
      this.request<NoticePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createQualitativeMonitorPoint: (
      mapId: string,
      data: CreateQualitativeMonitorPointRequestDTO | CreateQuantitativeMonitorPointRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createEssayPoint: (mapId: string, data: CreateEssayPointDTO, params: RequestParams = {}) =>
      this.request<EssayPointDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllDivergencePointsByMapId: (
      mapId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageDivergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createDivergencePoint: (mapId: string, data: CreateDivergencePointDTO, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createConvergencePoint: (mapId: string, data: CreateConvergencePointDTO, params: RequestParams = {}) =>
      this.request<ConvergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createCheckpoint: (mapId: string, data: CreateCheckpointDTO, params: RequestParams = {}) =>
      this.request<CheckpointResponseDTO, void>({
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
     * @tags direct-message-controller
     * @name List
     * @request GET:/v1/journey/{journeyId}/direct-conversations
     * @secure
     * @response `200` `PageDirectConversationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    list: (
      journeyId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageDirectConversationDTO, void>({
        path: `/v1/journey/${journeyId}/direct-conversations`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name OpenDirectMessage
     * @request POST:/v1/journey/{journeyId}/direct-conversations
     * @secure
     * @response `200` `DirectConversationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    openDirectMessage: (journeyId: string, data: OpenDirectConversationDTO, params: RequestParams = {}) =>
      this.request<DirectConversationDTO, void>({
        path: `/v1/journey/${journeyId}/direct-conversations`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-controller
     * @name CreateOrGetJourneyChat
     * @request POST:/v1/journey-chat
     * @secure
     * @response `201` `JourneyChatResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createOrGetJourneyChat: (data: CreateJourneyChatDTO, params: RequestParams = {}) =>
      this.request<JourneyChatResponseDTO, void>({
        path: `/v1/journey-chat`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-controller
     * @name AddMessage
     * @request POST:/v1/journey-chat/journey/{journeyId}/message
     * @secure
     * @response `200` `JourneyChatResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addMessage: (journeyId: string, data: AddMessageDTO, params: RequestParams = {}) =>
      this.request<JourneyChatResponseDTO, void>({
        path: `/v1/journey-chat/journey/${journeyId}/message`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEssayPointResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponsesGroupedByParent[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createParentResponse: (essayPointId: string, data: CreateEssayPointResponseDTO, params: RequestParams = {}) =>
      this.request<EssayPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseDeleteByUserResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    replyResponse: (
      essayPointId: string,
      responseId: string,
      data: ReplyEssayPointResponseDTO,
      params: RequestParams = {},
    ) =>
      this.request<EssayPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generateSubjectiveQuestionMaterial: (
      data: CreateEssayPointSubjectiveQuestionMaterialDTO,
      params: RequestParams = {},
    ) =>
      this.request<EssayPointSubjectiveQuestionMaterialDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generateChallengingSituationMaterial: (
      data: CreateEssayPointChallengingSituationMaterialDTO,
      params: RequestParams = {},
    ) =>
      this.request<EssayPointMaterialChallengingSituationMaterialDTO, void>({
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
     * @tags divergence-point-controller
     * @name GetQuestionsDivergencePointById
     * @request GET:/v1/divergence-point/{divergencePointId}/question
     * @secure
     * @response `200` `DivergencePointQuestionResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getQuestionsDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointQuestionResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name AddQuestion
     * @request POST:/v1/divergence-point/{divergencePointId}/question
     * @secure
     * @response `201` `DivergencePointResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addQuestion: (divergencePointId: string, data: DivergencePointQuestionRequestDTO, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDebateSummary: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.request<QuestionCommentLLMSummarysResultResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    summaryDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentLLMSummarysResultResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    get: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageGPTQuestionSummaryResponseDTO, void>({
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
     * @name Create1
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
     * @secure
     * @response `201` `GPTQuestionSummaryResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    create1: (
      divergencePointId: string,
      questionId: string,
      data: GPTQuestionSummaryRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<GPTQuestionSummaryResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getParentComments: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageQuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createParentComment: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @name CreateReplyCommentWithAssistance
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/{questionCommentId}/reply/assisted/{assistantId}
     * @secure
     * @response `201` `QuestionCommentResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createReplyCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      questionCommentId: string,
      assistantId: string,
      data: QuestionCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/${questionCommentId}/reply/assisted/${assistantId}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: QuestionCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    dryCreateParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: CreateDryRunQuestionCommentDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDebateAnalysis: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.request<QuestionCommentLLMAnalysisResultResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    analyseDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QuestionCommentLLMAnalysisResultResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createAttachedLink: (divergencePointId: string, data: CreateAttachedLinkDTO, params: RequestParams = {}) =>
      this.request<AttachedLinkResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generateDivergencePointMaterial: (data: CreateDivergencePointMaterialDTO, params: RequestParams = {}) =>
      this.request<DivergencePointMaterialResponseDTO, void>({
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
     * @tags direct-message-controller
     * @name MarkRead
     * @request POST:/v1/direct-conversations/{id}/read
     * @secure
     * @response `200` `DirectConversationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    markRead: (id: string, params: RequestParams = {}) =>
      this.request<DirectConversationDTO, void>({
        path: `/v1/direct-conversations/${id}/read`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name Messages
     * @request GET:/v1/direct-conversations/{id}/messages
     * @secure
     * @response `200` `DirectMessagePageDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    messages: (
      id: string,
      query?: {
        before?: string;
        /**
         * @format int32
         * @default 30
         */
        size?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<DirectMessagePageDTO, void>({
        path: `/v1/direct-conversations/${id}/messages`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name Send
     * @request POST:/v1/direct-conversations/{id}/messages
     * @secure
     * @response `201` `DirectMessageDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    send: (id: string, data: SendDirectMessageDTO, params: RequestParams = {}) =>
      this.request<DirectMessageDTO, void>({
        path: `/v1/direct-conversations/${id}/messages`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageCriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createCriteria: (data: CreateCriteriaRequestDTO, params: RequestParams = {}) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @tags committee-controller
     * @name Save
     * @request POST:/v1/committee/result
     * @secure
     * @response `201` `CommitteeResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    save: (data: CommitteeCommand, params: RequestParams = {}) =>
      this.request<CommitteeResponseDTO, void>({
        path: `/v1/committee/result`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllCheckpointCommentsByCheckpointId: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCheckpointCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createCheckpointComment: (id: string, data: CreateCheckpointCommentDTO, params: RequestParams = {}) =>
      this.request<CheckpointCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    replyCheckpointComment: (commentId: string, data: CreateCheckpointCommentDTO, params: RequestParams = {}) =>
      this.request<CheckpointCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createChatRoom: (data: CreateChatRoomRequestDTO, params: RequestParams = {}) =>
      this.request<ChatRoomResponseDTO, void>({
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
     * @tags canvas-controller
     * @name Generate1
     * @request POST:/v1/canvas/generate
     * @secure
     * @response `200` `CanvasResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generate1: (data: CanvasCommand, params: RequestParams = {}) =>
      this.request<CanvasResponseDTO, void>({
        path: `/v1/canvas/generate`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllWritingStyles1: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageBehavioralProfileResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createWritingStyle1: (data: CreateBehavioralProfileDTO, params: RequestParams = {}) =>
      this.request<BehavioralProfileResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllAssistants: (
      query: {
        journeyId?: string;
        labId?: string;
        /** @default "ALL" */
        type?: "PUBLIC" | "PRIVATE" | "ALL" | "JOURNEY" | "LAB" | "PRIVATE_AND_LAB";
        /** @default false */
        simple?: boolean;
        query?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageAssistantResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createAssistant: (data: AssistantDTO, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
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
     * @tags assistant-controller
     * @name IncrementUseCount
     * @request POST:/v1/assistants/{id}/use
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    incrementUseCount: (id: string, data: AssistantUseRequestDTO, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/use`,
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
     * @name Like
     * @request POST:/v1/assistants/{id}/like
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    like: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/like`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name Unlike
     * @request DELETE:/v1/assistants/{id}/like
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unlike: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/like`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-comment-controller
     * @name AddComment
     * @request POST:/v1/assistants/{id}/comment
     * @secure
     * @response `201` `AssistantCommentResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addComment: (id: string, data: AssistantCommentRequestDTO, params: RequestParams = {}) =>
      this.request<AssistantCommentResponseDTO, void>({
        path: `/v1/assistants/${id}/comment`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createApplet: (data: CreateAppletDTO, params: RequestParams = {}) =>
      this.request<AppletResponseDTO, void>({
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
     * @tags status-point-controller
     * @name UpdateVisibility
     * @request PATCH:/v1/status-point/{id}/visibility
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateVisibility: (id: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name EnableShareResults
     * @request PATCH:/v1/status-point/{id}/share-results/enable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableShareResults: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/share-results/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name DisableShareResults
     * @request PATCH:/v1/status-point/{id}/share-results/disable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableShareResults: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/share-results/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Open
     * @request PATCH:/v1/status-point/{id}/open
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    open: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/open`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name UpdateName
     * @request PATCH:/v1/status-point/{id}/name
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateName: (id: string, data: UpdateStatusPointNameDTO, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/name`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name EnableMultipleAnswers
     * @request PATCH:/v1/status-point/{id}/multiple-answers/enable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableMultipleAnswers: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/multiple-answers/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name DisableMultipleAnswers
     * @request PATCH:/v1/status-point/{id}/multiple-answers/disable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableMultipleAnswers: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/multiple-answers/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name EnableIncognitoMode
     * @request PATCH:/v1/status-point/{id}/incognito-mode/enable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableIncognitoMode: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/incognito-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name DisableIncognitoMode
     * @request PATCH:/v1/status-point/{id}/incognito-mode/disable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableIncognitoMode: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/incognito-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name UpdateClosingDate
     * @request PATCH:/v1/status-point/{id}/closing-date
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateClosingDate: (id: string, data: UpdateStatusClosingDateDTO, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/closing-date`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name DisableClosingDate
     * @request PATCH:/v1/status-point/{id}/closing-date/disable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableClosingDate: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/closing-date/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Close
     * @request PATCH:/v1/status-point/{id}/close
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    close: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/close`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name EnableBlockAnswerDeletion
     * @request PATCH:/v1/status-point/{id}/block-answer-deletion/enable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableBlockAnswerDeletion: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/block-answer-deletion/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name DisableBlockAnswerDeletion
     * @request PATCH:/v1/status-point/{id}/block-answer-deletion/disable
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableBlockAnswerDeletion: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}/block-answer-deletion/disable`,
        method: "PATCH",
        secure: true,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    reduce: (questionSummaryId: string, params: RequestParams = {}) =>
      this.request<QuestionSummaryResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    hide: (questionSummaryId: string, data: UpdateQuestionSummaryHideDTO, params: RequestParams = {}) =>
      this.request<QuestionSummaryResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateMapItemPosition: (projectId: string, data: MapItemPositionDTO[], params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateProjectVisibility: (id: string, data: UpdateProjectVisibilityDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeMember: (id: string, userId: string, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateMemberRole: (id: string, userId: string, data: ProjectRolesNewUserDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @name ApplyTags
     * @request PATCH:/v1/project/{id}/user/{userId}/tags/apply
     * @secure
     * @response `200` `ProjectResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    applyTags: (id: string, userId: string, data: ProjectMemberSetTagRequestDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
        path: `/v1/project/${id}/user/${userId}/tags/apply`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    answerProjectNda: (id: string, data: AnswerProjectNdaDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    approveMember: (id: string, data: ApproveProjectUsersDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateRequestNda: (id: string, data: UpdateProjectRequestNdaDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableAi: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableAi: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateNoticePointVisibility: (noticePointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.request<NoticePointResponseDTO, void>({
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
     * @name GetDivergencePointById
     * @request GET:/v1/monitor-point/{monitorPointId}
     * @secure
     * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDivergencePointById: (monitorPointId: string, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteMonitorPointById: (monitorPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/monitor-point/${monitorPointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-controller
     * @name UpdateMonitorPointInfo
     * @request PATCH:/v1/monitor-point/{monitorPointId}
     * @secure
     * @response `200` `(QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO)` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateMonitorPointInfo: (monitorPointId: string, data: UpdateMonitorPointRequestDTO, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
        path: `/v1/monitor-point/${monitorPointId}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointVisibility: (monitorPointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointResponseDTO | QuantitativeMonitorPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    appendStatus: (
      monitorPointId: string,
      data: CreateQualitativeMonitorPointStatusRequestDTO | CreateQuantitativeMonitorPointStatusRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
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
     * @tags map-controller
     * @name UpdatePointPosition
     * @request PATCH:/v1/map/{mapId}/point/{pointId}/position
     * @secure
     * @response `200` `MapResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updatePointPosition: (mapId: string, pointId: string, data: UpdatePointPositionDTO, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
        path: `/v1/map/${mapId}/point/${pointId}/position`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateEssayPointVisibility: (essayPointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.request<EssayPointDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableUserEvaluationMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableUserEvaluationMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/user-evaluation-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableSingleShotMode
     * @request PATCH:/v1/essay-point/{essayPointId}/single-shot-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableSingleShotMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/single-shot-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableSingleShotMode
     * @request PATCH:/v1/essay-point/{essayPointId}/single-shot-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableSingleShotMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/single-shot-mode/disable`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disagreeToResponse: (essayPointId: string, responseId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    agreeToResponse: (essayPointId: string, responseId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    evaluateResponse: (essayPointId: string, essayPointResponseId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    evaluateAllResponse: (
      essayPointId: string,
      query?: {
        /** @format date-time */
        until?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/responses/all/evaluate`,
        method: "PATCH",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableMultipleResponseMode
     * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/enable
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
    enableMultipleResponseMode: (essayPointId: string, data: EssayPointResponseLimitDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/multiple-response-mode/enable`,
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
     * @name DisableMultipleResponseMode
     * @request PATCH:/v1/essay-point/{essayPointId}/multiple-response-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableMultipleResponseMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableIndividualMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableIndividualMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/individual-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableIncognitoMode1
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableIncognitoMode1: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/incognito-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableIncognitoMode1
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableIncognitoMode1: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/incognito-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableHideEvaluationGradeMode
     * @request PATCH:/v1/essay-point/{essayPointId}/hide-evaluation-grade-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableHideEvaluationGradeMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/hide-evaluation-grade-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableHideEvaluationGradeMode
     * @request PATCH:/v1/essay-point/{essayPointId}/hide-evaluation-grade-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableHideEvaluationGradeMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/hide-evaluation-grade-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name EnableEndTimeMode
     * @request PATCH:/v1/essay-point/{essayPointId}/end-time-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableEndTimeMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/end-time-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableEndTimeMode
     * @request PATCH:/v1/essay-point/{essayPointId}/end-time-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableEndTimeMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/end-time-mode/disable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name UpdateClosingDate1
     * @request PATCH:/v1/essay-point/{essayPointId}/closing-date
     * @secure
     * @response `200` `EssayPointDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateClosingDate1: (essayPointId: string, data: UpdateEssayPointDTO, params: RequestParams = {}) =>
      this.request<EssayPointDTO, void>({
        path: `/v1/essay-point/${essayPointId}/closing-date`,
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
     * @name EnableBlockAnswerDeletionMode
     * @request PATCH:/v1/essay-point/{essayPointId}/block-answer-deletion-mode/enable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableBlockAnswerDeletionMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/block-answer-deletion-mode/enable`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name DisableBlockAnswerDeletionMode
     * @request PATCH:/v1/essay-point/{essayPointId}/block-answer-deletion-mode/disable
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableBlockAnswerDeletionMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}/block-answer-deletion-mode/disable`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointVisibility1: (
      divergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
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
     * @name UpdateDivergencePointToolReference
     * @request PATCH:/v1/divergence-point/{divergencePointId}/tool/references
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointToolReference: (
      divergencePointId: string,
      data: UpdateSingleReferenceDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/tool/references`,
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
     * @name UpdateDivergencePointTitle
     * @request PATCH:/v1/divergence-point/{divergencePointId}/title
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointTitle: (
      divergencePointId: string,
      data: UpdateDivergencePointTitleRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/title`,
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
     * @name DeleteDivergencePointQuestion
     * @request DELETE:/v1/divergence-point/{divergencePointId}/question/{questionId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDivergencePointQuestion: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name UpdateDivergencePointQuestion
     * @request PATCH:/v1/divergence-point/{divergencePointId}/question/{questionId}
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointQuestion: (
      divergencePointId: string,
      questionId: string,
      data: DivergencePointQuestionRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}`,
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
     * @name UpdateDivergencePointIntroduction
     * @request PATCH:/v1/divergence-point/{divergencePointId}/introduction
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointIntroduction: (
      divergencePointId: string,
      data: UpdateDivergencePointIntroductionRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/introduction`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateRequestNda1: (
      divergencePointId: string,
      data: UpdateDivergencePointIncognitoModeDTO,
      params: RequestParams = {},
    ) =>
      this.request<DivergencePointResponseDTO, void>({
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
     * @name DeleteAttachedLink
     * @request DELETE:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteAttachedLink: (divergencePointId: string, attachedLinkId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/attached-link/${attachedLinkId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name UpdateAttachedLink
     * @request PATCH:/v1/divergence-point/{divergencePointId}/attached-link/{attachedLinkId}
     * @secure
     * @response `200` `AttachedLinkResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateAttachedLink: (
      divergencePointId: string,
      attachedLinkId: string,
      data: UpdateAttachedLinkDTO,
      params: RequestParams = {},
    ) =>
      this.request<AttachedLinkResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/attached-link/${attachedLinkId}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateApprovedStatus: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/approved`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name UpdateDivergencePointComment
     * @request PATCH:/v1/divergence-point/comment/{commentId}
     * @secure
     * @response `200` `QuestionCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateDivergencePointComment: (commentId: string, data: QuestionCommentRequestDTO, params: RequestParams = {}) =>
      this.request<QuestionCommentResponseDTO, void>({
        path: `/v1/divergence-point/comment/${commentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableSharedWithLabs: (id: string, params: RequestParams = {}) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableSharedWithLabs: (id: string, params: RequestParams = {}) =>
      this.request<CriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.request<ConvergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteConvergencePoint: (convergencePointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateConvergencePoint: (convergencePointId: string, data: UpdateConvergencePointDTO, params: RequestParams = {}) =>
      this.request<ConvergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateConvergencePointVisibility: (
      convergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {},
    ) =>
      this.request<ConvergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateCheckpointVisibility: (checkpointId: string, data: UpdateVisibilityDTO, params: RequestParams = {}) =>
      this.request<CheckpointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    summarizeChatRoomWindow: (id: string, windowId: string, params: RequestParams = {}) =>
      this.request<ChatWindowResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    openWindow: (id: string, params: RequestParams = {}) =>
      this.request<ChatWindowResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<ChatWindowLastResponseResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    closeRoom: (id: string, params: RequestParams = {}) =>
      this.request<ChatRoomResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO, void>({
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
     * @name RemoveSharedJourneyId
     * @request PATCH:/v1/assistants/{id}/unshare-journey
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeSharedJourneyId: (
      id: string,
      query: {
        journeyId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/unshare-journey`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO, void>({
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
     * @name AddSharedJourneyId
     * @request PATCH:/v1/assistants/{id}/share-journey
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addSharedJourneyId: (
      id: string,
      query: {
        journeyId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/share-journey`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableSharedLab: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-lab`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name EnableSharedJourney
     * @request PATCH:/v1/assistants/{id}/enable-share-journey
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableSharedJourney: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-journey`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enableShareCommunity: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-community`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name ShareByLink
     * @request PATCH:/v1/assistants/{id}/enable-share-by-link
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    shareByLink: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/enable-share-by-link`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableSharedLab: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-lab`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name DisableSharedJourney
     * @request PATCH:/v1/assistants/{id}/disable-share-journey
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableSharedJourney: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-journey`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disableShareCommunity: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-community`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name UnshareByLink
     * @request PATCH:/v1/assistants/{id}/disable-share-by-link
     * @secure
     * @response `200` `AssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unshareByLink: (id: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO, void>({
        path: `/v1/assistants/${id}/disable-share-by-link`,
        method: "PATCH",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-comment-controller
     * @name DeleteComment
     * @request DELETE:/v1/assistants/{assistantId}/comment/{commentId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteComment: (assistantId: string, commentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/assistants/${assistantId}/comment/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-comment-controller
     * @name UpdateComment
     * @request PATCH:/v1/assistants/{assistantId}/comment/{commentId}
     * @secure
     * @response `200` `AssistantCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateComment: (
      assistantId: string,
      commentId: string,
      data: AssistantCommentRequestDTO,
      params: RequestParams = {},
    ) =>
      this.request<AssistantCommentResponseDTO, void>({
        path: `/v1/assistants/${assistantId}/comment/${commentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writer-controller
     * @name ListPromptCatalog
     * @request GET:/v1/writer/prompt-catalog
     * @secure
     * @response `200` `PageWriterPromptResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listPromptCatalog: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageWriterPromptResponseDTO, void>({
        path: `/v1/writer/prompt-catalog`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writer-controller
     * @name GetAnalysis
     * @request GET:/v1/writer/analyse/{id}
     * @secure
     * @response `200` `WriterAnalysisResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAnalysis: (id: string, params: RequestParams = {}) =>
      this.request<WriterAnalysisResponseDTO, void>({
        path: `/v1/writer/analyse/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writer-controller
     * @name DeleteAnalysis
     * @request DELETE:/v1/writer/analyse/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteAnalysis: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/writer/analyse/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags writer-controller
     * @name ListAnalysesByJourney
     * @request GET:/v1/writer/analyse/journey/{journeyId}
     * @secure
     * @response `200` `PageWriterAnalysisResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listAnalysesByJourney: (
      journeyId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageWriterAnalysisResponseDTO, void>({
        path: `/v1/writer/analyse/journey/${journeyId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name GetById3
     * @request GET:/v1/status-point/{id}
     * @secure
     * @response `200` `StatusPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById3: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponseDTO, void>({
        path: `/v1/status-point/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-controller
     * @name Delete1
     * @request DELETE:/v1/status-point/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    delete1: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/status-point/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name AnsweredQuestions
     * @request GET:/v1/status-point/{id}/answer/{answerId}/answered-questions
     * @secure
     * @response `200` `(AnsweredQuestionDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    answeredQuestions: (id: string, answerId: string, params: RequestParams = {}) =>
      this.request<AnsweredQuestionDTO[], void>({
        path: `/v1/status-point/${id}/answer/${answerId}/answered-questions`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name Responses
     * @request GET:/v1/status-point/{id}/answer/responses
     * @secure
     * @response `200` `StatusPointResponsesDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    responses: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointResponsesDTO, void>({
        path: `/v1/status-point/${id}/answer/responses`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name ResponsesPage
     * @request GET:/v1/status-point/{id}/answer/responses/page
     * @secure
     * @response `200` `PageStatusPointResponseEntryDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    responsesPage: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageStatusPointResponseEntryDTO, void>({
        path: `/v1/status-point/${id}/answer/responses/page`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name IdentifiedResponses
     * @request GET:/v1/status-point/{id}/answer/responses/identified
     * @secure
     * @response `200` `PageIdentifiedStatusPointResponseEntryDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    identifiedResponses: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageIdentifiedStatusPointResponseEntryDTO, void>({
        path: `/v1/status-point/${id}/answer/responses/identified`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name GetAllForUser
     * @request GET:/v1/status-point/{id}/answer/me
     * @secure
     * @response `200` `(StatusPointAnswerResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllForUser: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointAnswerResponseDTO[], void>({
        path: `/v1/status-point/${id}/answer/me`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags status-point-answer-controller
     * @name GetLatest
     * @request GET:/v1/status-point/{id}/answer/me/latest
     * @secure
     * @response `200` `StatusPointAnswerResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getLatest: (id: string, params: RequestParams = {}) =>
      this.request<StatusPointAnswerResponseDTO, void>({
        path: `/v1/status-point/${id}/answer/me/latest`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name SearchPoints
     * @request GET:/v1/project/{projectId}/point/search
     * @secure
     * @response `200` `(PointSearchResultDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    searchPoints: (
      projectId: string,
      query: {
        query: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PointSearchResultDTO[], void>({
        path: `/v1/project/${projectId}/point/search`,
        method: "GET",
        query: query,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listOfTheMostInfluentialUsers: (
      projectId: string,
      query: {
        map: string[];
        divergencePoint: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<AuthorScoreDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectUsers: (id: string, params: RequestParams = {}) =>
      this.request<ProjectMemberResponseInternalDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUsersInteractions: (id: string, params: RequestParams = {}) =>
      this.request<ProjectMemberStatisticsVO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectStatistics: (id: string, params: RequestParams = {}) =>
      this.request<ProjectStatisticsVO, void>({
        path: `/v1/project/${id}/statistics`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetProjectByIdOptimized
     * @request GET:/v1/project/{id}/optimized
     * @secure
     * @response `200` `ProjectOptimizedResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectByIdOptimized: (id: string, params: RequestParams = {}) =>
      this.request<ProjectOptimizedResponseDTO, void>({
        path: `/v1/project/${id}/optimized`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCommentEngagementByMap: (id: string, params: RequestParams = {}) =>
      this.request<MapStatisticsVO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCommentEngagementByContent: (id: string, params: RequestParams = {}) =>
      this.request<CommentEngagementByDivergencePointVO[], void>({
        path: `/v1/project/${id}/divergence-point-engagement`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name ListAssignedAssistants
     * @request GET:/v1/project/{id}/assistants
     * @secure
     * @response `200` `PageAssistantResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listAssignedAssistants: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageAssistantResponseDTO, void>({
        path: `/v1/project/${id}/assistants`,
        method: "GET",
        query: query,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUserProjectParticipation: (userId: string, params: RequestParams = {}) =>
      this.request<ProjectParticipationResponseDTO[], void>({
        path: `/v1/project/user/${userId}/participation`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags project-controller
     * @name GetJourneysWithMapsByUser
     * @request GET:/v1/project/user/{userId}/journeys-with-maps
     * @secure
     * @response `200` `(JourneyWithMapsDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getJourneysWithMapsByUser: (userId: string, params: RequestParams = {}) =>
      this.request<JourneyWithMapsDTO[], void>({
        path: `/v1/project/user/${userId}/journeys-with-maps`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMeProjectParticipation: (params: RequestParams = {}) =>
      this.request<ProjectParticipationResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    enrollment: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ProjectResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageProjectSummaryDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getReportSummaryProjectsByUser: (params: RequestParams = {}) =>
      this.request<ProjectSummaryReportVO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getLabsWithProjects: (params: RequestParams = {}) =>
      this.request<LabResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageProjectExploreDTO, void>({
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
     * @name GetStatus
     * @request GET:/v1/monitor-point/{monitorPointId}/status/{statusId}
     * @secure
     * @response `200` `(QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO)` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getStatus: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.request<QualitativeMonitorPointStatusResponseDTO | QuantitativeMonitorPointStatusResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteStatus: (monitorPointId: string, statusId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getStatusCommentsGroupedByStatus: (monitorPointId: string, params: RequestParams = {}) =>
      this.request<MonitorPointStatusCommentGroupedByStatus[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getComment: (monitorPointId: string, commentId: string, params: RequestParams = {}) =>
      this.request<MonitorPointStatusCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getPlanUsage: (
      query?: {
        includeSharingMembers?: boolean;
        includeParticipation?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<AccountPlanUsageSummaryResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getPlanUsageParticipation: (accountSharingUserId: string, params: RequestParams = {}) =>
      this.request<AccountPlanUsageVO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getPlanUsageByLabs: (
      query?: {
        includeParticipation?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<AccountPlanUsageLabsVO[], void>({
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
     * @name GetAllMap
     * @request GET:/v1/map/{mapId}/content
     * @secure
     * @response `200` `object` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllMap: (
      mapId: string,
      query?: {
        lang?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<object, void>({
        path: `/v1/map/${mapId}/content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMapWordCloud: (id: string, params: RequestParams = {}) =>
      this.request<WordCloudResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMapStatistics: (id: string, params: RequestParams = {}) =>
      this.request<MapStatisticsVO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageLabStatisticsVO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageProjectViewVO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getProjectsBySubdomain: (
      query: {
        subdomain: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageLabStatisticsVO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getSharedLabsWithMe: (
      query: {
        labName?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageLabRolesCountDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageLabStatisticsVO, void>({
        path: `/v1/lab/projects`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name Group
     * @request GET:/v1/journey/{journeyId}/group-conversation
     * @secure
     * @response `200` `DirectConversationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    group: (journeyId: string, params: RequestParams = {}) =>
      this.request<DirectConversationDTO, void>({
        path: `/v1/journey/${journeyId}/group-conversation`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name UnreadCount
     * @request GET:/v1/journey/{journeyId}/direct-conversations/unread-count
     * @secure
     * @response `200` `UnreadCountDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unreadCount: (journeyId: string, params: RequestParams = {}) =>
      this.request<UnreadCountDTO, void>({
        path: `/v1/journey/${journeyId}/direct-conversations/unread-count`,
        method: "GET",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageJourneySummaryDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    findById: (
      id: string,
      query?: {
        /** @default false */
        onlyMentors?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<JourneySummaryDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<JourneySummaryMemberDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<JourneySummaryMemberDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<JourneySummaryMemberDTO[], void>({
        path: `/v1/journey/summary/${id}/active-people`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-controller
     * @name GetJourneyChatByJourneyId
     * @request GET:/v1/journey-chat/journey/{journeyId}
     * @secure
     * @response `200` `JourneyChatResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getJourneyChatByJourneyId: (journeyId: string, params: RequestParams = {}) =>
      this.request<JourneyChatResponseDTO, void>({
        path: `/v1/journey-chat/journey/${journeyId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-controller
     * @name GetMessagesByJourneyId
     * @request GET:/v1/journey-chat/journey/{journeyId}/messages
     * @secure
     * @response `200` `PageChatMessageDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMessagesByJourneyId: (
      journeyId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageChatMessageDTO, void>({
        path: `/v1/journey-chat/journey/${journeyId}/messages`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-controller
     * @name SubscribeToJourneyChatEvents
     * @request GET:/v1/journey-chat/journey/{journeyId}/events
     * @secure
     * @response `200` `SseEmitter` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    subscribeToJourneyChatEvents: (journeyId: string, params: RequestParams = {}) =>
      this.request<SseEmitter, void>({
        path: `/v1/journey-chat/journey/${journeyId}/events`,
        method: "GET",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEssayPoint: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointDetailDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteEssayPoint: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/essay-point/${essayPointId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name GetEssayPointResponsesEvaluationJobStatus
     * @request GET:/v1/essay-point/{essayPointId}/responses/job/status
     * @secure
     * @response `200` `EssayPointResponseEvaluationJobStatusVO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEssayPointResponsesEvaluationJobStatus: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseEvaluationJobStatusVO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/job/status`,
        method: "GET",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    countResponses: (essayPointId: string, params: RequestParams = {}) =>
      this.request<UserEssayPointCountResponsesVO, void>({
        path: `/v1/essay-point/${essayPointId}/responses/count`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name CountAllUnevaluatedResponsesResult
     * @request GET:/v1/essay-point/{essayPointId}/responses/all/unevaluated/count
     * @secure
     * @response `200` `EssayPointResponsesWithoutEvalResultUntilCount` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    countAllUnevaluatedResponsesResult: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponsesWithoutEvalResultUntilCount, void>({
        path: `/v1/essay-point/${essayPointId}/responses/all/unevaluated/count`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name GetUserRemainingAnswerCount
     * @request GET:/v1/essay-point/{essayPointId}/me/remaining-answers
     * @secure
     * @response `200` `EssayPointResponseLimitDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUserRemainingAnswerCount: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointResponseLimitDTO, void>({
        path: `/v1/essay-point/${essayPointId}/me/remaining-answers`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-response-controller
     * @name ExportEssayPointResponse
     * @request GET:/v1/essay-point/{essayPointId}/export
     * @secure
     * @response `200` `ExportEssayPointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    exportEssayPointResponse: (essayPointId: string, params: RequestParams = {}) =>
      this.request<ExportEssayPointResponseDTO, void>({
        path: `/v1/essay-point/${essayPointId}/export`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDivergencePointById1: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "DELETE",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getContentComments: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.request<QuestionCommentContentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCommentsByQuestionIdGroupedByQuestionReport: (
      divergencePointId: string,
      questionId: string,
      query?: {
        orderBy?: "NEWEST" | "MOST_LIKED" | "MOST_COMMENTED";
      },
      params: RequestParams = {},
    ) =>
      this.request<CommentsByQuestionVO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/report`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags question-comment-controller
     * @name GetMyContributionInDivergencePoint
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/my-contributions
     * @secure
     * @response `200` `CommentsByQuestionVO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMyContributionInDivergencePoint: (divergencePointId: string, questionId: string, params: RequestParams = {}) =>
      this.request<CommentsByQuestionVO, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/comment/my-contributions`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<CountResponsesWithoutAssistantCommentDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getQuestionCountComments: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<QuestionItemDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCommentsGroupedByQuestionReport: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<CommentsGroupedByQuestionVO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    hasCommentContributionOnContent: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointCommentContributionResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/comment/contribution`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name GetMessage
     * @request GET:/v1/direct-messages/{id}
     * @secure
     * @response `200` `DirectMessageDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMessage: (id: string, params: RequestParams = {}) =>
      this.request<DirectMessageDTO, void>({
        path: `/v1/direct-messages/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name GetDirectMessage
     * @request GET:/v1/direct-conversations/{id}
     * @secure
     * @response `200` `DirectConversationDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDirectMessage: (id: string, params: RequestParams = {}) =>
      this.request<DirectConversationDTO, void>({
        path: `/v1/direct-conversations/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags direct-message-controller
     * @name DeleteDirectMessage
     * @request DELETE:/v1/direct-conversations/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDirectMessage: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/direct-conversations/${id}`,
        method: "DELETE",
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getSubjectiveQuestionCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getChallengingSituationCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCriteriaResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getConvergencePointAnswer: (convergencePointId: string, params: RequestParams = {}) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
        path: `/v1/convergence-point/${convergencePointId}/answer/me`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags committee-controller
     * @name GetById4
     * @request GET:/v1/committee/result/{id}
     * @secure
     * @response `200` `CommitteeResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById4: (id: string, params: RequestParams = {}) =>
      this.request<CommitteeResponseDTO, void>({
        path: `/v1/committee/result/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags committee-controller
     * @name Delete2
     * @request DELETE:/v1/committee/result/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    delete2: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/committee/result/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags committee-controller
     * @name ListByJourney
     * @request GET:/v1/committee/result/journey/{journeyId}
     * @secure
     * @response `200` `PageCommitteeSummaryDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listByJourney: (
      journeyId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCommitteeSummaryDTO, void>({
        path: `/v1/committee/result/journey/${journeyId}`,
        method: "GET",
        query: query,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllReplyCheckpointCommentsByParentId: (
      parentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCheckpointCommentResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getChatRoom: (id: string, params: RequestParams = {}) =>
      this.request<ChatRoomResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getCurrentWindow: (id: string, params: RequestParams = {}) =>
      this.request<ChatWindowResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    checkChatUsage: (
      query?: {
        /** @format date */
        day?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<boolean, void>({
        path: `/v1/chat-room/usage/me/free-chat-availability`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags canvas-controller
     * @name GetById5
     * @request GET:/v1/canvas/{id}
     * @secure
     * @response `200` `CanvasResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getById5: (id: string, params: RequestParams = {}) =>
      this.request<CanvasResponseDTO, void>({
        path: `/v1/canvas/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags canvas-controller
     * @name ListTypes
     * @request GET:/v1/canvas/types
     * @secure
     * @response `200` `(CanvasTypeDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listTypes: (params: RequestParams = {}) =>
      this.request<CanvasTypeDTO[], void>({
        path: `/v1/canvas/types`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags canvas-controller
     * @name ListByJourney1
     * @request GET:/v1/canvas/journey/{journeyId}
     * @secure
     * @response `200` `PageCanvasResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listByJourney1: (
      journeyId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCanvasResponseDTO, void>({
        path: `/v1/canvas/journey/${journeyId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-comment-controller
     * @name GetComments
     * @request GET:/v1/assistants/{id}/comments
     * @secure
     * @response `200` `PageAssistantCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getComments: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageAssistantCommentResponseDTO, void>({
        path: `/v1/assistants/${id}/comments`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getWritingStyles: (params: RequestParams = {}) =>
      this.request<WritingStylesResponseDTO[], void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getBehavioralProfile: (params: RequestParams = {}) =>
      this.request<BehavioralProfileResponseDTO[], void>({
        path: `/v1/assistants/behavioral-profile`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name CheckPublicAssistants
     * @request GET:/v1/assistants/author/{authorId}/check-public/internal
     * @secure
     * @response `200` `boolean` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    checkPublicAssistants: (authorId: string, params: RequestParams = {}) =>
      this.request<boolean, void>({
        path: `/v1/assistants/author/${authorId}/check-public/internal`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name CheckPublicAssistants1
     * @request GET:/v1/assistants/createdby/{authorId}/check-public/internal
     * @secure
     * @response `200` `boolean` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    checkPublicAssistants1: (authorId: string, params: RequestParams = {}) =>
      this.request<boolean, void>({
        path: `/v1/assistants/createdby/${authorId}/check-public/internal`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetAllPublicAssistants
     * @request GET:/v1/assistants/author/{authorId}
     * @secure
     * @response `200` `(AssistantResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllPublicAssistants: (
      authorId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO[], void>({
        path: `/v1/assistants/author/${authorId}`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags assistant-controller
     * @name GetAllPublicAssistants1
     * @request GET:/v1/assistants/createdby/{authorId}
     * @secure
     * @response `200` `(AssistantResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllPublicAssistants1: (
      authorId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<AssistantResponseDTO[], void>({
        path: `/v1/assistants/createdby/${authorId}`,
        method: "GET",
        query: query,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAll1: (
      query: {
        pageable: Pageable;
        title?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageAppletResponseDTO, void>({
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
     * @name Delete3
     * @request DELETE:/v1/question/gptsummary/{questionSummaryId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    delete3: (questionSummaryId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteQuestionComment: (questionCommentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    disapproveMember: (id: string, data: DisapproveProjectUsersDTO, params: RequestParams = {}) =>
      this.request<ProjectResponseDTO, void>({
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
     * @name RemoveTags
     * @request DELETE:/v1/project/{id}/tags/{tagId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeTags: (id: string, tagId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/project/${id}/tags/${tagId}`,
        method: "DELETE",
        secure: true,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeConnectionLink: (id: string, connectionLinkId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/project/${id}/connection-link/${connectionLinkId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags monitor-point-status-comment-controller
     * @name DeleteComment1
     * @request DELETE:/v1/monitor-point/comments/{id}
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteComment1: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/monitor-point/comments/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name DeleteDivergencePointToolReference
     * @request DELETE:/v1/divergence-point/{divergencePointId}/tool/references/{index}
     * @secure
     * @response `200` `DivergencePointResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDivergencePointToolReference: (divergencePointId: string, index: number, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}/tool/references/${index}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDebateSummary: (divergencePointId: string, questionId: string, id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteDebateAnalysis: (divergencePointId: string, questionId: string, id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/divergence-point/${divergencePointId}/question/${questionId}/analysis/${id}`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteCheckpointCommentById: (commentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @name Generate2
     * @request POST:/gpt/learn
     * @secure
     * @response `200` `GptLearnResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    generate2: (data: GptLearnDTO, params: RequestParams = {}) =>
      this.request<GptLearnResponseDTO, void>({
        path: `/gpt/learn`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
}
