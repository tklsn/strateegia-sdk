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
  public baseUrl: string = "https://api.strateegia.digital/templates";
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
 * @title Strateegia Templates - Api Documentation
 * @version 1.3.2
 * @license
 * @baseUrl https://api.strateegia.digital/templates
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to templates of the strateegia.digital platform
 */
export class Templates<SecurityDataType extends unknown> {
  http: HttpClient<SecurityDataType>;

  constructor(http: HttpClient<SecurityDataType>) {
    this.http = http;
  }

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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<void, any>({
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
      this.http.request<PageTemplateResponseDTO, any>({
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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<TemplateResponseDTO, any>({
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
      this.http.request<OfficialTemplateDTO, any>({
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
      this.http.request<MapResponseDTO, any>({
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
      this.http.request<PageTemplateExploreResponseDTO, any>({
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
      this.http.request<EssayPointDTO, any>({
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
      this.http.request<DivergencePointResponseDTO, any>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
}
