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

export interface UpdateTemplateDTO {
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

export interface Author {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
}

export interface MapItem {
  id: string;
  title: string;
}

export interface TemplateResponseDTO {
  id?: string;
  title: string;
  description?: string;
  hasLiked?: boolean;
  /** @format int32 */
  likesCount: number;
  maps?: MapItem[];
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  projectId?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format int64 */
  downloads?: number;
  author: Author;
}

export interface CreateTemplateDTO {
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
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  projectId: string;
}

export interface UpdateTemplateVisibilityDTO {
  visibility: "PRIVATE" | "PUBLIC";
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

export interface PageTemplateResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: TemplateResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  pageable?: PageableObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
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

export interface OfficialMapDTO {
  id: string;
  title: string;
  points: PointItem[];
}

export interface OfficialTemplateDTO {
  id: string;
  title: string;
  description?: string;
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  maps: OfficialMapDTO[];
}

export interface PointItem {
  id: string;
  position: Position;
  pointType: "DIVERGENCE" | "CONVERSATION" | "CONVERGENCE" | "ESSAY";
}

export interface Position {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export interface MapResponseDTO {
  id?: string;
  templateId: string;
  title: string;
  points: PointItem[];
  /** @format date-time */
  createdAt?: string;
}

export interface PageTemplateExploreResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: TemplateExploreResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  pageable?: PageableObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  empty?: boolean;
}

export interface TemplateExploreResponseDTO {
  id?: string;
  title: string;
  description?: string;
  hasLiked?: boolean;
  /** @format int32 */
  likesCount: number;
  maps?: MapItem[];
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  projectId?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format int64 */
  downloads?: number;
  author: Author;
  createdBy?: string;
}

export interface EssayPointDTO {
  id?: string;
  mapId: string;
  position: PositionDTO;
  type: string;
  theme: string;
  thematic?: string;
  language: string;
  supportTexts: string[];
  incognitoMode: boolean;
  individualMode: boolean;
  multiResponseMode: boolean;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface PositionDTO {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export interface AttachedLinkResponseDTO {
  id: string;
  title: string;
  url: string;
  author: Author;
}

export interface DivergencePointResponseDTO {
  id?: string;
  introduction?: string;
  mapId: string;
  position: PositionDTO;
  tool: ToolResponseDTO;
  attachedLinks: AttachedLinkResponseDTO[];
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface QuestionItem {
  id: string;
  question: string;
}

export interface ReferenceItem {
  description: string;
  url: string;
}

export interface ToolResponseDTO {
  id: string;
  title: string;
  description?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  author: Author;
  questions: QuestionItem[];
  references: ReferenceItem[];
  visibility: "PRIVATE" | "PUBLIC";
  /** @format date-time */
  createdAt?: string;
  createdBy?: string;
  /** @format date-time */
  updatedAt?: string;
  updatedBy?: string;
}

export namespace V1 {
  /**
   * No description
   * @tags template-controller
   * @name GetTemplateById
   * @request GET:/v1/template/{id}
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   */
  export namespace GetTemplateById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name UpdateTemplate
   * @request PUT:/v1/template/{id}
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   */
  export namespace UpdateTemplate {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTemplateDTO;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name DeleteTemplate
   * @request DELETE:/v1/template/{id}
   * @secure
   * @response `204` `void` No Content
   */
  export namespace DeleteTemplate {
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
   * @tags template-controller
   * @name GetMyTemplates
   * @request GET:/v1/template
   * @secure
   * @response `200` `PageTemplateResponseDTO` OK
   */
  export namespace GetMyTemplates {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      visibility?: "PRIVATE" | "PUBLIC";
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageTemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name CreateTemplate
   * @request POST:/v1/template
   * @secure
   * @response `201` `TemplateResponseDTO` Created
   */
  export namespace CreateTemplate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTemplateDTO;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name AddLike
   * @request POST:/v1/template/like/{templateId}
   * @secure
   * @response `201` `TemplateResponseDTO` Created
   */
  export namespace AddLike {
    export type RequestParams = {
      templateId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name RemoveLike
   * @request DELETE:/v1/template/like/{templateId}
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   */
  export namespace RemoveLike {
    export type RequestParams = {
      templateId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name UpdateVisibility
   * @request PATCH:/v1/template/{id}/visibility
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   */
  export namespace UpdateVisibility {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTemplateVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = TemplateResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name GetOfficialTemplateById
   * @request GET:/v1/template/{id}/official
   * @secure
   * @response `200` `OfficialTemplateDTO` OK
   */
  export namespace GetOfficialTemplateById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OfficialTemplateDTO;
  }

  /**
   * No description
   * @tags map-controller
   * @name GetMapById
   * @request GET:/v1/template/map/{id}
   * @secure
   * @response `200` `MapResponseDTO` OK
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
   * @tags template-controller
   * @name ExploreAllTemplates
   * @request GET:/v1/template/explore
   * @secure
   * @response `200` `PageTemplateExploreResponseDTO` OK
   */
  export namespace ExploreAllTemplates {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      official?: boolean;
      createdBy?: string;
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageTemplateExploreResponseDTO;
  }

  /**
   * No description
   * @tags essay-point-controller
   * @name GetEssayPointById
   * @request GET:/v1/essay-point/{essayPointId}
   * @secure
   * @response `200` `EssayPointDTO` OK
   */
  export namespace GetEssayPointById {
    export type RequestParams = {
      essayPointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EssayPointDTO;
  }

  /**
   * No description
   * @tags divergence-point-controller
   * @name GetDivergencePointById
   * @request GET:/v1/divergence-point/{divergencePointId}
   * @secure
   * @response `200` `DivergencePointResponseDTO` OK
   */
  export namespace GetDivergencePointById {
    export type RequestParams = {
      divergencePointId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DivergencePointResponseDTO;
  }
}

import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, HeadersDefaults, ResponseType } from "axios";
import axios from "axios";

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
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/templates",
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
 * @title Strateegia Templates - Api Documentation
 * @version 1.3.2
 * @license
 * @baseUrl https://api.strateegia.digital/templates
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to templates of the strateegia.digital platform
 */
export class Templates<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags template-controller
     * @name GetTemplateById
     * @request GET:/v1/template/{id}
     * @secure
     * @response `200` `TemplateResponseDTO` OK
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
     * @response `200` `TemplateResponseDTO` OK
     */
    updateTemplate: (id: string, data: UpdateTemplateDTO, params: RequestParams = {}) =>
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
     * @response `204` `void` No Content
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
     * @response `200` `PageTemplateResponseDTO` OK
     */
    getMyTemplates: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        visibility?: "PRIVATE" | "PUBLIC";
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `201` `TemplateResponseDTO` Created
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
     * @response `201` `TemplateResponseDTO` Created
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
     * @response `200` `TemplateResponseDTO` OK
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
     * @response `200` `TemplateResponseDTO` OK
     */
    updateVisibility: (id: string, data: UpdateTemplateVisibilityDTO, params: RequestParams = {}) =>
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
     * @response `200` `OfficialTemplateDTO` OK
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
     * @response `200` `MapResponseDTO` OK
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
     * @response `200` `PageTemplateExploreResponseDTO` OK
     */
    exploreAllTemplates: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        official?: boolean;
        createdBy?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `200` `EssayPointDTO` OK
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
     * @response `200` `DivergencePointResponseDTO` OK
     */
    getDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, any>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
}
