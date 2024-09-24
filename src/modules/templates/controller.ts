import { HttpClient } from "../http/controller";
import { ApiConfig, ContentType, RequestParams } from "../http/types";
import {
  CreateTemplateDTO,
  DivergencePointResponseDTO,
  EssayPointDTO,
  MapResponseDTO,
  OfficialTemplateDTO,
  Pageable,
  PageTemplateExploreResponseDTO,
  PageTemplateResponseDTO,
  TemplateResponseDTO,
  UpdateTemplateDTO,
  UpdateTemplateVisibilityDTO,
} from "./types";

/**
 * @title Strateegia Templates - Api Documentation
 * @version 1.3.2
 * @license
 * @baseUrl https://api.strateegia.digital/templates
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to templates of the strateegia.digital platform
 */
export class Templates<
  SecurityDataType extends unknown
> extends HttpClient<SecurityDataType> {
  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    super(apiConfig, "templates");
  }
  v1 = {
    /**
     * No description
     *
     * @tags template-controller
     * @name GetTemplateById
     * @request GET:/v1/template/{id}
     * @secure
     */
    getTemplateById: (id: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name UpdateTemplate
     * @request PUT:/v1/template/{id}
     * @secure
     */
    updateTemplate: (
      id: string,
      data: UpdateTemplateDTO,
      params: RequestParams = {}
    ) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name DeleteTemplate
     * @request DELETE:/v1/template/{id}
     * @secure
     */
    deleteTemplate: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/v1/template/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name GetMyTemplates
     * @request GET:/v1/template
     * @secure
     */
    getMyTemplates: (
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
        pageable: Pageable;
      },
      params: RequestParams = {}
    ) =>
      this.request<PageTemplateResponseDTO, any>({
        path: `/v1/template`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name CreateTemplate
     * @request POST:/v1/template
     * @secure
     */
    createTemplate: (data: CreateTemplateDTO, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name AddLike
     * @request POST:/v1/template/like/{templateId}
     * @secure
     */
    addLike: (templateId: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template/like/${templateId}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name RemoveLike
     * @request DELETE:/v1/template/like/{templateId}
     * @secure
     */
    removeLike: (templateId: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template/like/${templateId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name UpdateVisibility
     * @request PATCH:/v1/template/{id}/visibility
     * @secure
     */
    updateVisibility: (
      id: string,
      data: UpdateTemplateVisibilityDTO,
      params: RequestParams = {}
    ) =>
      this.request<TemplateResponseDTO, any>({
        path: `/v1/template/${id}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name GetOfficialTemplateById
     * @request GET:/v1/template/{id}/official
     * @secure
     */
    getOfficialTemplateById: (id: string, params: RequestParams = {}) =>
      this.request<OfficialTemplateDTO, any>({
        path: `/v1/template/${id}/official`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags map-controller
     * @name GetMapById
     * @request GET:/v1/template/map/{id}
     * @secure
     */
    getMapById: (id: string, params: RequestParams = {}) =>
      this.request<MapResponseDTO, any>({
        path: `/v1/template/map/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-controller
     * @name ExploreAllTemplates
     * @request GET:/v1/template/explore
     * @secure
     */
    exploreAllTemplates: (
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
        official?: boolean;
        createdBy?: string;
        pageable: Pageable;
      },
      params: RequestParams = {}
    ) =>
      this.request<PageTemplateExploreResponseDTO, any>({
        path: `/v1/template/explore`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags essay-point-controller
     * @name GetEssayPointById
     * @request GET:/v1/essay-point/{essayPointId}
     * @secure
     */
    getEssayPointById: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointDTO, any>({
        path: `/v1/essay-point/${essayPointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags divergence-point-controller
     * @name GetDivergencePointById
     * @request GET:/v1/divergence-point/{divergencePointId}
     * @secure
     */
    getDivergencePointById: (
      divergencePointId: string,
      params: RequestParams = {}
    ) =>
      this.request<DivergencePointResponseDTO, any>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
}
