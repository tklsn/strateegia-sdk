import { HttpClient } from "../http/controller";
import { ApiConfig, ContentType, RequestParams } from "../http/types";
import {
  AccountPlanUsageVO,
  CreateToolDTO,
  Pageable,
  PageToolResponseDTO,
  ToolIdDTO,
  ToolResponseDTO,
  UpdateToolDTO,
  UpdateToolVisibilityDTO,
} from "./types";

/**
 * @title Strateegia Tools - Api Documentation
 * @version 2.3.2
 * @license
 * @baseUrl https://api.strateegia.digital/tools
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to tools of the strateegia.digital platform
 */
export class Tools<
  SecurityDataType extends unknown
> extends HttpClient<SecurityDataType> {
  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    super(apiConfig, "tools");
  }
  v1 = {
    /**
     * No description
     *
     * @tags tool-controller
     * @name GetById
     * @request GET:/v1/tool/{id}
     * @secure
     */
    getById: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Update
     * @request PUT:/v1/tool/{id}
     * @secure
     */
    update: (id: string, data: UpdateToolDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Delete
     * @request DELETE:/v1/tool/{id}
     * @secure
     */
    delete: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/tool/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name GetById1
     * @request GET:/v1/kit/{id}
     * @secure
     */
    getById1: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Update1
     * @request PUT:/v1/kit/{id}
     * @secure
     */
    update1: (id: string, data: UpdateToolDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Delete1
     * @request DELETE:/v1/kit/{id}
     * @secure
     */
    delete1: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/kit/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name GetToolsFromToolbox
     * @request GET:/v1/toolbox
     * @secure
     */
    getToolsFromToolbox: (params: RequestParams = {}) =>
      this.request<ToolResponseDTO[], void>({
        path: `/v1/toolbox`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name CreateToolbox
     * @request POST:/v1/toolbox
     * @secure
     */
    createToolbox: (params: RequestParams = {}) =>
      this.request<ToolResponseDTO[], void>({
        path: `/v1/toolbox`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name AddToolOnToolbox
     * @request POST:/v1/toolbox/tool
     * @secure
     */
    addToolOnToolbox: (data: ToolIdDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/toolbox/tool`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name AddToolOnToolbox1
     * @request POST:/v1/toolbox/kit
     * @secure
     */
    addToolOnToolbox1: (data: ToolIdDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/toolbox/kit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Duplicate
     * @request POST:/v1/tool/{id}/copy
     * @secure
     */
    duplicate: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}/copy`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Duplicate1
     * @request POST:/v1/kit/{id}/copy
     * @secure
     */
    duplicate1: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}/copy`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name GetAllMyTools
     * @request GET:/v1/tool
     * @secure
     */
    getAllMyTools: (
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
      this.request<PageToolResponseDTO, void>({
        path: `/v1/tool`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Create
     * @request POST:/v1/tool
     * @secure
     */
    create: (data: CreateToolDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name GetAllMyTools1
     * @request GET:/v1/kit
     * @secure
     */
    getAllMyTools1: (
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
      this.request<PageToolResponseDTO, void>({
        path: `/v1/kit`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Create1
     * @request POST:/v1/kit
     * @secure
     */
    create1: (data: CreateToolDTO, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name UpdateVisibility
     * @request PATCH:/v1/tool/{id}/visibility
     * @secure
     */
    updateVisibility: (
      id: string,
      data: UpdateToolVisibilityDTO,
      params: RequestParams = {}
    ) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name UpdateVisibility1
     * @request PATCH:/v1/kit/{id}/visibility
     * @secure
     */
    updateVisibility1: (
      id: string,
      data: UpdateToolVisibilityDTO,
      params: RequestParams = {}
    ) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}/visibility`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name GetAllExplore
     * @request GET:/v1/tool/explore
     * @secure
     */
    getAllExplore: (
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
      this.request<PageToolResponseDTO, void>({
        path: `/v1/tool/explore`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name GetAllExplore1
     * @request GET:/v1/kit/explore
     * @secure
     */
    getAllExplore1: (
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
      this.request<PageToolResponseDTO, void>({
        path: `/v1/kit/explore`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags account-plan-limit-controller
     * @name GetPlanUsage
     * @request GET:/v1/me/plan-usage
     * @secure
     */
    getPlanUsage: (params: RequestParams = {}) =>
      this.request<AccountPlanUsageVO, void>({
        path: `/v1/me/plan-usage`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name RemoveToolFromToolbox
     * @request DELETE:/v1/toolbox/tool/{id}
     * @secure
     */
    removeToolFromToolbox: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/toolbox/tool/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags toolbox-controller
     * @name RemoveToolFromToolbox1
     * @request DELETE:/v1/toolbox/kit/{id}
     * @secure
     */
    removeToolFromToolbox1: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/toolbox/kit/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
