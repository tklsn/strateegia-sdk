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
  avatar_url?: string;
}

export interface MapItem {
  id: string;
  title: string;
}

export interface TemplateResponseDTO {
  id?: string;
  title: string;
  description?: string;
  has_liked?: boolean;
  /** @format int32 */
  likes_count: number;
  maps?: MapItem[];
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  project_id?: string;
  /** @format date-time */
  created_at?: string;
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
  /** @minLength 1 */
  project_id: string;
}

export interface CreateCommentDTO {
  /**
   * @minLength 1
   * @maxLength 3000
   */
  text: string;
}

export interface CommentResponseDTO {
  id: string;
  template_id: string;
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

export interface UpdateCommentDTO {
  /**
   * @minLength 1
   * @maxLength 3000
   */
  text: string;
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
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: TemplateResponseDTO[];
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
  unpaged?: boolean;
  paged?: boolean;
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

export interface PageCommentResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: CommentResponseDTO[];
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

export type CheckPointItem = UtilRequiredKeys<PointItem, "id" | "position" | "point_type" | "visible"> & {
  description: string;
  meeting_place?: string;
  /** @format date-time */
  opening_date: string;
  status: "SCHEDULED" | "OPEN" | "CLOSED";
  /** @format date-time */
  closed_at?: string;
};

export type ConvergencePointItem = UtilRequiredKeys<PointItem, "id" | "position" | "point_type" | "visible"> & {
  /** @format date-time */
  closing_date: string;
  status: "OPEN" | "CLOSED";
  title?: string;
};

export type DivergencePointItem = UtilRequiredKeys<PointItem, "id" | "position" | "point_type" | "visible"> & {
  title: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
};

export type EssayPointItem = UtilRequiredKeys<PointItem, "id" | "position" | "point_type" | "visible"> & {
  title: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
};

export interface OfficialMapDTO {
  id: string;
  title: string;
  points: (CheckPointItem | ConvergencePointItem | DivergencePointItem | EssayPointItem | StatusPointItem)[];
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
  point_type: "DIVERGENCE" | "CONVERSATION" | "CONVERGENCE" | "ESSAY" | "STATUS";
  visible: boolean;
  pointType: string;
}

export interface Position {
  /** @format int32 */
  row: number;
  /** @format int32 */
  col: number;
}

export type StatusPointItem = UtilRequiredKeys<PointItem, "id" | "position" | "point_type" | "visible"> & {
  title: string;
};

export interface MapResponseDTO {
  id?: string;
  template_id: string;
  title: string;
  points: (CheckPointItem | ConvergencePointItem | DivergencePointItem | EssayPointItem | StatusPointItem)[];
  /** @format date-time */
  created_at?: string;
}

export interface PageTemplateExploreResponseDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: TemplateExploreResponseDTO[];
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

export interface TemplateExploreResponseDTO {
  id?: string;
  title: string;
  description?: string;
  has_liked?: boolean;
  /** @format int32 */
  likes_count: number;
  maps?: MapItem[];
  color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  project_id?: string;
  /** @format date-time */
  created_at?: string;
  /** @format int64 */
  downloads?: number;
  author: Author;
  created_by?: string;
}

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
  multi_response_mode: boolean;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  name: string;
  visible: boolean;
  block_answer_deletion_mode: boolean;
  /** @format int32 */
  response_limit?: number;
  hide_evaluation_grade_mode: boolean;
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
  map_id: string;
  position: PositionDTO;
  tool: ToolResponseDTO;
  attached_links: AttachedLinkResponseDTO[];
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  visible: boolean;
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
  created_at?: string;
  created_by?: string;
  /** @format date-time */
  updated_at?: string;
  updated_by?: string;
}

export namespace V1 {
  /**
   * No description
   * @tags template-controller
   * @name GetTemplateById
   * @request GET:/v1/template/{id}
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags template-comment-controller
   * @name ListComments
   * @request GET:/v1/template/{templateId}/comments
   * @secure
   * @response `200` `PageCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListComments {
    export type RequestParams = {
      templateId: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageCommentResponseDTO;
  }

  /**
   * No description
   * @tags template-comment-controller
   * @name AddComment
   * @request POST:/v1/template/{templateId}/comments
   * @secure
   * @response `201` `CommentResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddComment {
    export type RequestParams = {
      templateId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CommentResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name AddLike
   * @request POST:/v1/template/like/{templateId}
   * @secure
   * @response `201` `TemplateResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @tags template-comment-controller
   * @name DeleteComment
   * @request DELETE:/v1/template/{templateId}/comments/{commentId}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteComment {
    export type RequestParams = {
      templateId: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags template-comment-controller
   * @name UpdateComment
   * @request PATCH:/v1/template/{templateId}/comments/{commentId}
   * @secure
   * @response `200` `CommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateComment {
    export type RequestParams = {
      templateId: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCommentDTO;
    export type RequestHeaders = {};
    export type ResponseBody = CommentResponseDTO;
  }

  /**
   * No description
   * @tags template-controller
   * @name UpdateVisibility
   * @request PATCH:/v1/template/{id}/visibility
   * @secure
   * @response `200` `TemplateResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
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
   * @tags template-controller
   * @name ExploreAllTemplates
   * @request GET:/v1/template/explore
   * @secure
   * @response `200` `PageTemplateExploreResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getTemplateById: (id: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateTemplate: (id: string, data: UpdateTemplateDTO, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteTemplate: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageTemplateResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    createTemplate: (data: CreateTemplateDTO, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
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
     * @tags template-comment-controller
     * @name ListComments
     * @request GET:/v1/template/{templateId}/comments
     * @secure
     * @response `200` `PageCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listComments: (
      templateId: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageCommentResponseDTO, void>({
        path: `/v1/template/${templateId}/comments`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-comment-controller
     * @name AddComment
     * @request POST:/v1/template/{templateId}/comments
     * @secure
     * @response `201` `CommentResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addComment: (templateId: string, data: CreateCommentDTO, params: RequestParams = {}) =>
      this.request<CommentResponseDTO, void>({
        path: `/v1/template/${templateId}/comments`,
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addLike: (templateId: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    removeLike: (templateId: string, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
        path: `/v1/template/like/${templateId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-comment-controller
     * @name DeleteComment
     * @request DELETE:/v1/template/{templateId}/comments/{commentId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteComment: (templateId: string, commentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/template/${templateId}/comments/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags template-comment-controller
     * @name UpdateComment
     * @request PATCH:/v1/template/{templateId}/comments/{commentId}
     * @secure
     * @response `200` `CommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateComment: (templateId: string, commentId: string, data: UpdateCommentDTO, params: RequestParams = {}) =>
      this.request<CommentResponseDTO, void>({
        path: `/v1/template/${templateId}/comments/${commentId}`,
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
     * @name UpdateVisibility
     * @request PATCH:/v1/template/{id}/visibility
     * @secure
     * @response `200` `TemplateResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateVisibility: (id: string, data: UpdateTemplateVisibilityDTO, params: RequestParams = {}) =>
      this.request<TemplateResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getOfficialTemplateById: (id: string, params: RequestParams = {}) =>
      this.request<OfficialTemplateDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getMapById: (id: string, params: RequestParams = {}) =>
      this.request<MapResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
      this.request<PageTemplateExploreResponseDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getEssayPointById: (essayPointId: string, params: RequestParams = {}) =>
      this.request<EssayPointDTO, void>({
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
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getDivergencePointById: (divergencePointId: string, params: RequestParams = {}) =>
      this.request<DivergencePointResponseDTO, void>({
        path: `/v1/divergence-point/${divergencePointId}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
}
