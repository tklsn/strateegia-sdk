import { HttpClient } from "../http/controller";
import { ApiConfig, ContentType, RequestParams } from "../http/types";
import {
  AccountPlanUsageLabsVO,
  AccountPlanUsageSummaryResponseDTO,
  AccountPlanUsageVO,
  AddProjectUsersDTO,
  AnswerConvergencePointDTO,
  AnswerProjectNdaDTO,
  AppletResponseDTO,
  ApproveProjectUsersDTO,
  AssistantDTO,
  AssistantResponseDTO,
  AttachedLinkResponseDTO,
  AuthorScoreDTO,
  BehavioralProfileResponseDTO,
  ChatCompletion,
  ChatRoomResponseDTO,
  ChatWindowLastResponseResponseDTO,
  ChatWindowResponseDTO,
  CheckpointCommentResponseDTO,
  CheckpointResponseDTO,
  CommentEngagementByDivergencePointVO,
  CommentsByQuestionVO,
  CommentsGroupedByQuestionVO,
  ConnectionLinkResponseDTO,
  ConvergencePointAnswerResponseDTO,
  ConvergencePointResponseDTO,
  CountResponsesWithoutAssistantCommentDTO,
  CreateAppletDTO,
  CreateAttachedLinkDTO,
  CreateBehavioralProfileDTO,
  CreateChatRoomRequestDTO,
  CreateCheckpointCommentDTO,
  CreateCheckpointDTO,
  CreateConnectionLinkDTO,
  CreateConvergencePointDTO,
  CreateCriteriaRequestDTO,
  CreateDivergencePointDTO,
  CreateDivergencePointMaterialDTO,
  CreateDryRunQuestionCommentDTO,
  CreateEssayPointChallengingSituationMaterialDTO,
  CreateEssayPointDTO,
  CreateEssayPointResponseDTO,
  CreateEssayPointSubjectiveQuestionMaterialDTO,
  CreateMapByTemplateDTO,
  CreateMonitorPointStatusCommentRequestDTO,
  CreateNoticePointDTO,
  CreateOrUpdateMapDTO,
  CreateProjectDTO,
  CreateQualitativeMonitorPointRequestDTO,
  CreateQualitativeMonitorPointStatusRequestDTO,
  CreateQuantitativeMonitorPointRequestDTO,
  CreateQuantitativeMonitorPointStatusRequestDTO,
  CreateQuestionCommentDTO,
  CreateWritingStyleDTO,
  CriteriaResponseDTO,
  DisapproveProjectUsersDTO,
  DivergencePointCommentContributionResponseDTO,
  DivergencePointMaterialResponseDTO,
  DivergencePointQuestionResponseDTO,
  DivergencePointResponseDTO,
  EssayPointDetailDTO,
  EssayPointDTO,
  EssayPointMaterialChallengingSituationMaterialDTO,
  EssayPointResponseDeleteByUserResponseDTO,
  EssayPointResponseDTO,
  EssayPointResponsesGroupedByParent,
  EssayPointSubjectiveQuestionMaterialDTO,
  GetJourneyUsersDTO,
  GptLearnDTO,
  GPTQuestionSummaryRequestDTO,
  GPTQuestionSummaryResponseDTO,
  JourneySummaryDTO,
  JourneySummaryMemberDTO,
  LabResponseDTO,
  MapItemPositionDTO,
  MapResponseDTO,
  MapStatisticsVO,
  MonitorPointAnalysisRequestDTO,
  MonitorPointAnalysisResponseDTO,
  MonitorPointStatusCommentGroupedByStatus,
  MonitorPointStatusCommentResponseDTO,
  NoticePointResponseDTO,
  Pageable,
  PageAppletResponseDTO,
  PageAssistantResponseDTO,
  PageBehavioralProfileResponseDTO,
  PageCheckpointCommentResponseDTO,
  PageCriteriaResponseDTO,
  PageDivergencePointResponseDTO,
  PageGPTQuestionSummaryResponseDTO,
  PageJourneySummaryDTO,
  PageLabRolesCountDTO,
  PageLabStatisticsVO,
  PageProjectExploreDTO,
  PageProjectSummaryDTO,
  PageProjectViewVO,
  PageQuestionCommentResponseDTO,
  PageWritingStylesResponseDTO,
  ProjectInviteResponseDTO,
  ProjectInviteUserResponseDTO,
  ProjectMemberResponseDTO,
  ProjectMemberResponseInternalDTO,
  ProjectMemberStatisticsVO,
  ProjectParticipationResponseDTO,
  ProjectResponseDTO,
  ProjectRolesNewUserDTO,
  ProjectsGroupedByLabVO,
  ProjectStatisticsVO,
  ProjectSummaryReportVO,
  QualitativeMonitorPointResponseDTO,
  QualitativeMonitorPointStatusResponseDTO,
  QuantitativeMonitorPointResponseDTO,
  QuantitativeMonitorPointStatusResponseDTO,
  QuestionCommentContentResponseDTO,
  QuestionCommentLLMAnalysisResultResponseDTO,
  QuestionCommentLLMRequestDTO,
  QuestionCommentLLMSummarysResultResponseDTO,
  QuestionCommentResponseDTO,
  QuestionItemDTO,
  QuestionSummaryResponseDTO,
  ReplyEssayPointResponseDTO,
  SendMessageToChatRoomRequestDTO,
  UpdateAppletDTO,
  UpdateBehavioralProfileDTO,
  UpdateCheckpointDTO,
  UpdateConvergencePointDTO,
  UpdateDivergencePointIncognitoModeDTO,
  UpdateNoticePointDTO,
  UpdateProjectDTO,
  UpdateProjectInviteDTO,
  UpdateProjectRequestNdaDTO,
  UpdateProjectVisibilityDTO,
  UpdateQuestionSummaryDTO,
  UpdateQuestionSummaryHideDTO,
  UpdateVisibilityDTO,
  UpdateWritingStyleDTO,
  UserEssayPointCountResponsesVO,
  WordCloudResponseDTO,
  WritingStylesResponseDTO,
} from "./types";

/**
 * @title Strateegia Projects - Api Documentation
 * @version 2.9.4
 * @license
 * @baseUrl https://api.strateegia.digital/projects
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to projects of the strateegia.digital platform
 */
export class Project<
  SecurityDataType extends unknown
> extends HttpClient<SecurityDataType> {
  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    super(apiConfig, "projects");
  }

  v1 = {
    /**
     * No description
     *
     * @tags writing-style-controller
     * @name GetById
     * @request GET:/v1/writing-styles/{id}
     * @secure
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
     */
    updateWritingStyle: (
      id: string,
      data: UpdateWritingStyleDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags question-summary-controller
     * @name Edit
     * @request PUT:/v1/question/summary/{questionSummaryId}
     * @secure
     */
    edit: (
      questionSummaryId: string,
      data: UpdateQuestionSummaryDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateProjectInfo: (
      id: string,
      data: UpdateProjectDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateNoticePoint: (
      id: string,
      data: UpdateNoticePointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateMap: (
      id: string,
      data: CreateOrUpdateMapDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags criteria-controller
     * @name GetCriteriaById
     * @request GET:/v1/criteria/{id}
     * @secure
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
     */
    updateCriteria: (
      id: string,
      data: CreateCriteriaRequestDTO,
      params: RequestParams = {}
    ) =>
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
     */
    closeConvergencePoint: (
      convergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    updateConvergencePointAnswer: (
      convergencePointId: string,
      data: AnswerConvergencePointDTO,
      params: RequestParams = {}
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
     */
    answerConvergencePoint: (
      convergencePointId: string,
      data: AnswerConvergencePointDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags checkpoint-controller
     * @name GetCheckpointById
     * @request GET:/v1/checkpoint/{id}
     * @secure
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
     */
    updateCheckpoint: (
      id: string,
      data: UpdateCheckpointDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags behavioral-profile-controller
     * @name GetById1
     * @request GET:/v1/behavioral-profile/{id}
     * @secure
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
     */
    updateWritingStyle1: (
      id: string,
      data: UpdateBehavioralProfileDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateAssistant: (
      id: string,
      data: AssistantDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateApplet: (
      id: string,
      data: UpdateAppletDTO,
      params: RequestParams = {}
    ) =>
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
     */
    getAllWritingStyles: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createWritingStyle: (
      data: CreateWritingStyleDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags question-comment-controller
     * @name GetReplyComments
     * @request GET:/v1/question/comment/{questionCommentId}/reply
     * @secure
     */
    getReplyComments: (
      questionCommentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    replyQuestionComment: (
      questionCommentId: string,
      data: CreateQuestionCommentDTO,
      params: RequestParams = {}
    ) =>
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
     */
    addCommentAgreement: (
      questionCommentId: string,
      params: RequestParams = {}
    ) =>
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
     */
    removeCommentAgreement: (
      questionCommentId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getAllProjectsByUser: (
      query: {
        /** @default "" */
        title?: string;
        lab?: string;
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createMap: (
      projectId: string,
      data: CreateOrUpdateMapDTO,
      params: RequestParams = {}
    ) =>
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
     * @name CreateMapsByTemplate
     * @request POST:/v1/project/{projectId}/map/template
     * @secure
     */
    createMapsByTemplate: (
      projectId: string,
      data: CreateMapByTemplateDTO,
      params: RequestParams = {}
    ) =>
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
     */
    addMember: (
      id: string,
      data: AddProjectUsersDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags project-invite-controller
     * @name GetProjectInvite
     * @request GET:/v1/project/{id}/invite
     * @secure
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
     */
    updateProjectInvite: (
      id: string,
      data: UpdateProjectInviteDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags project-controller
     * @name GetConnectionLinks
     * @request GET:/v1/project/{id}/connection-link
     * @secure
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
     */
    createConnectionLink: (
      id: string,
      data: CreateConnectionLinkDTO,
      params: RequestParams = {}
    ) =>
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
     * @name GetJourneysByIds
     * @request POST:/v1/project/users/get-by-journey-ids
     * @secure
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
     */
    addCommentAgreement1: (
      monitorPointId: string,
      statusId: string,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointStatusResponseDTO
        | QuantitativeMonitorPointStatusResponseDTO,
        void
      >({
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
     */
    removeCommentAgreement1: (
      monitorPointId: string,
      statusId: string,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointStatusResponseDTO
        | QuantitativeMonitorPointStatusResponseDTO,
        void
      >({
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
     */
    createMonitorPointStatusComment: (
      monitorPointId: string,
      monitorPointStatusId: string,
      data: CreateMonitorPointStatusCommentRequestDTO,
      params: RequestParams = {}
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
     */
    analyseMonitorPoint: (
      monitorPointId: string,
      data: MonitorPointAnalysisRequestDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags notice-point-controller
     * @name CreateNoticePoint
     * @request POST:/v1/map/{mapId}/notice-point
     * @secure
     */
    createNoticePoint: (
      mapId: string,
      data: CreateNoticePointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    createQualitativeMonitorPoint: (
      mapId: string,
      data:
        | CreateQualitativeMonitorPointRequestDTO
        | CreateQuantitativeMonitorPointRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointResponseDTO
        | QuantitativeMonitorPointResponseDTO,
        void
      >({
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
     */
    createEssayPoint: (
      mapId: string,
      data: CreateEssayPointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    getAllDivergencePointsByMapId: (
      mapId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createDivergencePoint: (
      mapId: string,
      data: CreateDivergencePointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    createConvergencePoint: (
      mapId: string,
      data: CreateConvergencePointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    createCheckpoint: (
      mapId: string,
      data: CreateCheckpointDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags essay-point-response-controller
     * @name GetEssayPointResponses
     * @request GET:/v1/essay-point/{essayPointId}/responses
     * @secure
     */
    getEssayPointResponses: (
      essayPointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    createParentResponse: (
      essayPointId: string,
      data: CreateEssayPointResponseDTO,
      params: RequestParams = {}
    ) =>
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
     */
    replyResponse: (
      essayPointId: string,
      responseId: string,
      data: ReplyEssayPointResponseDTO,
      params: RequestParams = {}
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
     */
    generateSubjectiveQuestionMaterial: (
      data: CreateEssayPointSubjectiveQuestionMaterialDTO,
      params: RequestParams = {}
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
     */
    generateChallengingSituationMaterial: (
      data: CreateEssayPointChallengingSituationMaterialDTO,
      params: RequestParams = {}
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
     * @tags question-comment-controller
     * @name GetDebateSummary
     * @request GET:/v1/divergence-point/{divergencePointId}/question/{questionId}/summary
     * @secure
     */
    getDebateSummary: (
      divergencePointId: string,
      questionId: string,
      params: RequestParams = {}
    ) =>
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
     */
    summaryDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {}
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
     */
    get: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @name Create
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/gptsummary
     * @secure
     */
    create: (
      divergencePointId: string,
      questionId: string,
      data: GPTQuestionSummaryRequestDTO,
      params: RequestParams = {}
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
     */
    getParentComments: (
      divergencePointId: string,
      questionId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createParentComment: (
      divergencePointId: string,
      questionId: string,
      data: CreateQuestionCommentDTO,
      params: RequestParams = {}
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
     * @name CreateParentCommentWithAssistance
     * @request POST:/v1/divergence-point/{divergencePointId}/question/{questionId}/comment/assisted/{assistantId}
     * @secure
     */
    createParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: CreateQuestionCommentDTO,
      params: RequestParams = {}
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
     */
    dryCreateParentCommentWithAssistance: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      data: CreateDryRunQuestionCommentDTO,
      params: RequestParams = {}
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
      params: RequestParams = {}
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
     */
    getDebateAnalysis: (
      divergencePointId: string,
      questionId: string,
      params: RequestParams = {}
    ) =>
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
     */
    analyseDebate: (
      divergencePointId: string,
      questionId: string,
      data: QuestionCommentLLMRequestDTO,
      params: RequestParams = {}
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
     */
    createAttachedLink: (
      divergencePointId: string,
      data: CreateAttachedLinkDTO,
      params: RequestParams = {}
    ) =>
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
     */
    generateDivergencePointMaterial: (
      data: CreateDivergencePointMaterialDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags criteria-controller
     * @name GetAll
     * @request GET:/v1/criteria
     * @secure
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
      params: RequestParams = {}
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
     */
    createCriteria: (
      data: CreateCriteriaRequestDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags checkpoint-comment-controller
     * @name GetAllCheckpointCommentsByCheckpointId
     * @request GET:/v1/checkpoint/{id}/comment
     * @secure
     */
    getAllCheckpointCommentsByCheckpointId: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createCheckpointComment: (
      id: string,
      data: CreateCheckpointCommentDTO,
      params: RequestParams = {}
    ) =>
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
     */
    replyCheckpointComment: (
      commentId: string,
      data: CreateCheckpointCommentDTO,
      params: RequestParams = {}
    ) =>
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
     */
    createChatRoom: (
      data: CreateChatRoomRequestDTO,
      params: RequestParams = {}
    ) =>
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
     * @tags behavioral-profile-controller
     * @name GetAllWritingStyles1
     * @request GET:/v1/behavioral-profile
     * @secure
     */
    getAllWritingStyles1: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    createWritingStyle1: (
      data: CreateBehavioralProfileDTO,
      params: RequestParams = {}
    ) =>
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
      params: RequestParams = {}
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
     * @tags applet-controller
     * @name CreateApplet
     * @request POST:/v1/applet/create
     * @secure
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
     * @tags question-summary-controller
     * @name Reduce
     * @request PATCH:/v1/question/summary/{questionSummaryId}/reduce
     * @secure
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
     */
    hide: (
      questionSummaryId: string,
      data: UpdateQuestionSummaryHideDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateMapItemPosition: (
      projectId: string,
      data: MapItemPositionDTO[],
      params: RequestParams = {}
    ) =>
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
     */
    updateProjectVisibility: (
      id: string,
      data: UpdateProjectVisibilityDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateMemberRole: (
      id: string,
      userId: string,
      data: ProjectRolesNewUserDTO,
      params: RequestParams = {}
    ) =>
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
     * @name AnswerProjectNda
     * @request PATCH:/v1/project/{id}/user/nda
     * @secure
     */
    answerProjectNda: (
      id: string,
      data: AnswerProjectNdaDTO,
      params: RequestParams = {}
    ) =>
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
     */
    approveMember: (
      id: string,
      data: ApproveProjectUsersDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateRequestNda: (
      id: string,
      data: UpdateProjectRequestNdaDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateNoticePointVisibility: (
      noticePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
    ) =>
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
     * @name UpdateDivergencePointVisibility
     * @request PATCH:/v1/monitor-point/{monitorPointId}/visibility
     * @secure
     */
    updateDivergencePointVisibility: (
      monitorPointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointResponseDTO
        | QuantitativeMonitorPointResponseDTO,
        void
      >({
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
     */
    appendStatus: (
      monitorPointId: string,
      data:
        | CreateQualitativeMonitorPointStatusRequestDTO
        | CreateQuantitativeMonitorPointStatusRequestDTO,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointStatusResponseDTO
        | QuantitativeMonitorPointStatusResponseDTO,
        void
      >({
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
     */
    updateEssayPointVisibility: (
      essayPointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
    ) =>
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
     */
    enableUserEvaluationMode: (
      essayPointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    disableUserEvaluationMode: (
      essayPointId: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    disagreeToResponse: (
      essayPointId: string,
      responseId: string,
      params: RequestParams = {}
    ) =>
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
     */
    agreeToResponse: (
      essayPointId: string,
      responseId: string,
      params: RequestParams = {}
    ) =>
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
     */
    evaluateResponse: (
      essayPointId: string,
      essayPointResponseId: string,
      params: RequestParams = {}
    ) =>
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
     */
    evaluateAllResponse: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     */
    enableSingleResponseMode: (
      essayPointId: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    disableSingleResponseMode: (
      essayPointId: string,
      params: RequestParams = {}
    ) =>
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
     * @name EnableIncognitoMode
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/enable
     * @secure
     */
    enableIncognitoMode: (essayPointId: string, params: RequestParams = {}) =>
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
     * @name DisableIncognitoMode
     * @request PATCH:/v1/essay-point/{essayPointId}/incognito-mode/disable
     * @secure
     */
    disableIncognitoMode: (essayPointId: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     */
    updateDivergencePointVisibility1: (
      divergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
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
     * @name UpdateRequestNda1
     * @request PATCH:/v1/divergence-point/{divergencePointId}/incognito-mode
     * @secure
     */
    updateRequestNda1: (
      divergencePointId: string,
      data: UpdateDivergencePointIncognitoModeDTO,
      params: RequestParams = {}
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
     * @name UpdateApprovedStatus
     * @request PATCH:/v1/divergence-point/{divergencePointId}/approved
     * @secure
     */
    updateApprovedStatus: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<DivergencePointResponseDTO, void>({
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
     */
    removeSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {}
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
     */
    addSharedLabId: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {}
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
     */
    getConvergencePoint: (
      convergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    deleteConvergencePoint: (
      convergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    updateConvergencePoint: (
      convergencePointId: string,
      data: UpdateConvergencePointDTO,
      params: RequestParams = {}
    ) =>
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
     */
    updateConvergencePointVisibility: (
      convergencePointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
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
     */
    updateCheckpointVisibility: (
      checkpointId: string,
      data: UpdateVisibilityDTO,
      params: RequestParams = {}
    ) =>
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
     */
    summarizeChatRoomWindow: (
      id: string,
      windowId: string,
      params: RequestParams = {}
    ) =>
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
     */
    sendMessage: (
      id: string,
      data: SendMessageToChatRoomRequestDTO,
      query?: {
        /** @default false */
        openWindow?: boolean;
      },
      params: RequestParams = {}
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
     */
    removeSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {}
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
     * @name AddSharedLabId1
     * @request PATCH:/v1/assistants/{id}/share-lab
     * @secure
     */
    addSharedLabId1: (
      id: string,
      query: {
        labId: string;
      },
      params: RequestParams = {}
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
     * @name EnableSharedLab
     * @request PATCH:/v1/assistants/{id}/enable-share-lab
     * @secure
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
     * @name EnableShareCommunity
     * @request PATCH:/v1/assistants/{id}/enable-share-community
     * @secure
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
     * @name DisableSharedLab
     * @request PATCH:/v1/assistants/{id}/disable-share-lab
     * @secure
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
     * @name DisableShareCommunity
     * @request PATCH:/v1/assistants/{id}/disable-share-community
     * @secure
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
     * @tags project-controller
     * @name ListOfTheMostInfluentialUsers
     * @request GET:/v1/project/{projectId}/influential-users
     * @secure
     */
    listOfTheMostInfluentialUsers: (
      projectId: string,
      query: {
        map: string[];
        divergencePoint: string[];
      },
      params: RequestParams = {}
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
     * @name GetCommentEngagementByMap
     * @request GET:/v1/project/{id}/map-engagement
     * @secure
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
     * @tags project-user-controller
     * @name GetUserProjectParticipation
     * @request GET:/v1/project/user/{userId}/participation
     * @secure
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
     * @tags project-user-controller
     * @name GetMeProjectParticipation
     * @request GET:/v1/project/user/me/participation
     * @secure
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
     */
    enrollment: (
      query: {
        accountId: string;
        payload: string;
      },
      params: RequestParams = {}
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
     */
    getSummaryProjectsByUser: (
      query: {
        title?: string;
        color?:
          | "PURPLE"
          | "BLUE"
          | "TEAL"
          | "ORANGE"
          | "MAGENTA"
          | "PINK"
          | "YELLOW";
        visibility?: "PRIVATE" | "PUBLIC";
        projectRoles?: ("ADMIN" | "MENTOR" | "INVESTOR" | "INNOVATOR")[];
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getAllProjectsExplore: (
      query: {
        title?: string;
        color?:
          | "PURPLE"
          | "BLUE"
          | "TEAL"
          | "ORANGE"
          | "MAGENTA"
          | "PINK"
          | "YELLOW";
        free?: boolean;
        userId?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @name GetDivergencePointById
     * @request GET:/v1/monitor-point/{monitorPointId}
     * @secure
     */
    getDivergencePointById: (
      monitorPointId: string,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointResponseDTO
        | QuantitativeMonitorPointResponseDTO,
        void
      >({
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
     */
    deleteMonitorPointById: (
      monitorPointId: string,
      params: RequestParams = {}
    ) =>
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
     * @name GetStatus
     * @request GET:/v1/monitor-point/{monitorPointId}/status/{statusId}
     * @secure
     */
    getStatus: (
      monitorPointId: string,
      statusId: string,
      params: RequestParams = {}
    ) =>
      this.request<
        | QualitativeMonitorPointStatusResponseDTO
        | QuantitativeMonitorPointStatusResponseDTO,
        void
      >({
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
     */
    deleteStatus: (
      monitorPointId: string,
      statusId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getStatusCommentsGroupedByStatus: (
      monitorPointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getComment: (
      monitorPointId: string,
      commentId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getPlanUsage: (
      query?: {
        includeSharingMembers?: boolean;
        includeParticipation?: boolean;
      },
      params: RequestParams = {}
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
     */
    getPlanUsageParticipation: (
      accountSharingUserId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getPlanUsageByLabs: (
      query?: {
        includeParticipation?: boolean;
      },
      params: RequestParams = {}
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
     * @name GetMapWordCloud
     * @request GET:/v1/map/{id}/word-cloud
     * @secure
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
     */
    getLabsWithProjectsByLabId: (
      labOwnerId: string,
      query: {
        title?: string;
        color?:
          | "PURPLE"
          | "BLUE"
          | "TEAL"
          | "ORANGE"
          | "MAGENTA"
          | "PINK"
          | "YELLOW";
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getLabsWithProjectsByLabIdAndUserId: (
      labOwnerId: string,
      userId: string,
      query: {
        title?: string;
        color?:
          | "PURPLE"
          | "BLUE"
          | "TEAL"
          | "ORANGE"
          | "MAGENTA"
          | "PINK"
          | "YELLOW";
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getProjectsBySubdomain: (
      query: {
        subdomain: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getSharedLabsWithMe: (
      query: {
        labName?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getLabsWithProjects1: (
      query: {
        title?: string;
        color?:
          | "PURPLE"
          | "BLUE"
          | "TEAL"
          | "ORANGE"
          | "MAGENTA"
          | "PINK"
          | "YELLOW";
        subdomain?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     * @tags journey-summary-controller
     * @name FindAll
     * @request GET:/v1/journey/summary
     * @secure
     */
    findAll: (
      query: {
        q?: string;
        /** @default false */
        onlyMentors?: boolean;
        subdomain?: string;
        page: Pageable;
      },
      params: RequestParams = {}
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
     */
    findById: (
      id: string,
      query?: {
        /** @default false */
        onlyMentors?: boolean;
      },
      params: RequestParams = {}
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
     */
    getJourneySummaryPeople: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {}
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
     */
    getJourneySummaryMentors: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {}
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
     */
    getJourneySummaryActivePeople: (
      id: string,
      query?: {
        mapId?: string;
        /** @default false */
        withMetrics?: boolean;
      },
      params: RequestParams = {}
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
     * @tags essay-point-controller
     * @name GetEssayPoint
     * @request GET:/v1/essay-point/{essayPointId}
     * @secure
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
     * @name GetEssayPointResponse
     * @request GET:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
     * @secure
     */
    getEssayPointResponse: (
      essayPointId: string,
      essayPointResponseId: string,
      params: RequestParams = {}
    ) =>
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
     * @name DeleteResponse
     * @request DELETE:/v1/essay-point/{essayPointId}/responses/{essayPointResponseId}
     * @secure
     */
    deleteResponse: (
      essayPointId: string,
      essayPointResponseId: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     * @tags divergence-point-controller
     * @name GetDivergencePointById1
     * @request GET:/v1/divergence-point/{divergencePointId}
     * @secure
     */
    getDivergencePointById1: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    deleteDivergencePointById: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    getQuestionsDivergencePointById: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<DivergencePointQuestionResponseDTO, void>({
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
     */
    getContentComments: (
      divergencePointId: string,
      questionId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getCommentsByQuestionIdGroupedByQuestionReport: (
      divergencePointId: string,
      questionId: string,
      params: RequestParams = {}
    ) =>
      this.request<CommentsByQuestionVO, void>({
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
     */
    countAllQuestionCommentsWithAssistantComment: (
      divergencePointId: string,
      questionId: string,
      assistantId: string,
      query?: {
        /** @format date-time */
        until?: string;
      },
      params: RequestParams = {}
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
     */
    getQuestionCountComments: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    getCommentsGroupedByQuestionReport: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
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
     */
    hasCommentContributionOnContent: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<DivergencePointCommentContributionResponseDTO, void>({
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
     */
    getSubjectiveQuestionCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getChallengingSituationCriteria: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    getConvergencePointAnswer: (
      convergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<ConvergencePointAnswerResponseDTO, void>({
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
     */
    getAllReplyCheckpointCommentsByParentId: (
      parentId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {}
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
     */
    checkChatUsage: (
      query?: {
        /** @format date */
        day?: string;
      },
      params: RequestParams = {}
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
     * @tags assistant-controller
     * @name GetWritingStyles
     * @request GET:/v1/assistants/writing-styles
     * @secure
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
     * @name GetAllAssistantsById
     * @request GET:/v1/assistants/author/{authorId}
     * @secure
     */
    getAllAssistantsById: (authorId: string, params: RequestParams = {}) =>
      this.request<AssistantResponseDTO[], void>({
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
     */
    getAll1: (
      query: {
        pageable: Pageable;
        title?: string;
      },
      params: RequestParams = {}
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
     * @name Delete1
     * @request DELETE:/v1/question/gptsummary/{questionSummaryId}
     * @secure
     */
    delete1: (questionSummaryId: string, params: RequestParams = {}) =>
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
     */
    deleteQuestionComment: (
      questionCommentId: string,
      params: RequestParams = {}
    ) =>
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
     */
    disapproveMember: (
      id: string,
      data: DisapproveProjectUsersDTO,
      params: RequestParams = {}
    ) =>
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
     * @name RemoveConnectionLink
     * @request DELETE:/v1/project/{id}/connection-link/{connectionLinkId}
     * @secure
     */
    removeConnectionLink: (
      id: string,
      connectionLinkId: string,
      params: RequestParams = {}
    ) =>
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
     * @name DeleteComment
     * @request DELETE:/v1/monitor-point/comments/{id}
     * @secure
     */
    deleteComment: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     */
    deleteDebateSummary: (
      divergencePointId: string,
      questionId: string,
      id: string,
      params: RequestParams = {}
    ) =>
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
     */
    deleteDebateAnalysis: (
      divergencePointId: string,
      questionId: string,
      id: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    deleteAttachedLink: (
      divergencePointId: string,
      attachedLinkId: string,
      params: RequestParams = {}
    ) =>
      this.request<void, void>({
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
     */
    deleteCheckpointCommentById: (
      commentId: string,
      params: RequestParams = {}
    ) =>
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
     * @name Generate
     * @request POST:/gpt/learn
     * @secure
     */
    generate: (data: GptLearnDTO, params: RequestParams = {}) =>
      this.request<ChatCompletion, void>({
        path: `/gpt/learn`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
}
