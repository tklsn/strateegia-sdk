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

export interface SubscribeToPushNotificationDTO {
  /** @minLength 1 */
  registration_token: string;
}

export interface ConnectionLinkNotificationResponseDTO {
  id: string;
  connection_link_id: string;
  read: boolean;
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

export interface AncestorResponseDTO {
  project_id?: string;
  map_id?: string;
  essay_point_id?: string;
  divergence_point_id?: string;
  question_comment_id?: string;
  checkpoint_id?: string;
  convergence_point_id?: string;
  convergence_point_answer_id?: string;
  checkpoint_comment_id?: string;
  map_snapshot_id?: string;
  app_notification_id?: string;
  question_id?: string;
  essay_point_response_id?: string;
  parent_essay_point_response_id?: string;
  parent_question_comment_id?: string;
}

export interface AuthorSummary {
  id?: string;
  name: string;
}

export interface FlowNotificationByUserDTO {
  event_type: string;
  payload: Payload;
  context: NotificationContext;
  notification_id: string;
  user_id: string;
  read: boolean;
  id: string;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  /** @uniqueItems true */
  ancestors: AncestorResponseDTO[];
}

export interface NotificationContext {
  author: AuthorSummary;
}

export interface PageFlowNotificationByUserDTO {
  /** @format int32 */
  total_pages?: number;
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  size?: number;
  content?: FlowNotificationByUserDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  pageable?: PageableObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  number_of_elements?: number;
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

export type Payload = any;

export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface UnreadNotificationCountVO {
  /** @format int64 */
  count: number;
}

export interface DeleteFlowNotificationsDTO {
  /**
   * @maxItems 100
   * @minItems 1
   */
  notification_ids: string[];
}

export namespace V1 {
  /**
   * No description
   * @tags connection-link-notification-controller
   * @name MarkNotificationAsRead
   * @request PUT:/v1/notification/{projectId}/connection-link/read
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace MarkNotificationAsRead {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags flow-controller
   * @name MarkNotificationsAsRead
   * @request PUT:/v1/flow/{notificationId}/read
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace MarkNotificationsAsRead {
    export type RequestParams = {
      notificationId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags flow-controller
   * @name MarkProjectNotificationsAsRead
   * @request PUT:/v1/flow/{notificationId}/read/project
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace MarkProjectNotificationsAsRead {
    export type RequestParams = {
      notificationId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags flow-controller
   * @name MarkAllNotificationsAsRead
   * @request PUT:/v1/flow/read
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace MarkAllNotificationsAsRead {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags push-notification-controller
   * @name SubscribeToPushNotifications
   * @request POST:/v1/push-notification/subscription/me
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
  export namespace SubscribeToPushNotifications {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SubscribeToPushNotificationDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags connection-link-notification-controller
   * @name GetUnreadConnectionLinkNotificationsByProject
   * @request GET:/v1/notification/{projectId}/connection-link
   * @secure
   * @response `200` `(ConnectionLinkNotificationResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUnreadConnectionLinkNotificationsByProject {
    export type RequestParams = {
      projectId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ConnectionLinkNotificationResponseDTO[];
  }

  /**
   * No description
   * @tags flow-controller
   * @name GetFlowNotifications
   * @request GET:/v1/flow
   * @secure
   * @response `200` `PageFlowNotificationByUserDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetFlowNotifications {
    export type RequestParams = {};
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageFlowNotificationByUserDTO;
  }

  /**
   * No description
   * @tags flow-controller
   * @name DeleteNotifications
   * @request DELETE:/v1/flow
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
  export namespace DeleteNotifications {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = DeleteFlowNotificationsDTO;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags flow-controller
   * @name GetUnreadNotificationCount
   * @request GET:/v1/flow/count/unread
   * @secure
   * @response `200` `UnreadNotificationCountVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetUnreadNotificationCount {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UnreadNotificationCountVO;
  }

  /**
   * No description
   * @tags flow-controller
   * @name DeleteAllNotifications
   * @request DELETE:/v1/flow/all
   * @secure
   * @response `200` `void` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace DeleteAllNotifications {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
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
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/notifications",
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
 * @title Strateegia Notifications - Api Documentation
 * @version 2.8.2
 * @license
 * @baseUrl https://api.strateegia.digital/notifications
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to notifications of the strateegia.digital platform
 */
export class Notifications<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags connection-link-notification-controller
     * @name MarkNotificationAsRead
     * @request PUT:/v1/notification/{projectId}/connection-link/read
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    markNotificationAsRead: (projectId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/notification/${projectId}/connection-link/read`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name MarkNotificationsAsRead
     * @request PUT:/v1/flow/{notificationId}/read
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    markNotificationsAsRead: (notificationId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/flow/${notificationId}/read`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name MarkProjectNotificationsAsRead
     * @request PUT:/v1/flow/{notificationId}/read/project
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    markProjectNotificationsAsRead: (notificationId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/flow/${notificationId}/read/project`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name MarkAllNotificationsAsRead
     * @request PUT:/v1/flow/read
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    markAllNotificationsAsRead: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/flow/read`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags push-notification-controller
     * @name SubscribeToPushNotifications
     * @request POST:/v1/push-notification/subscription/me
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
    subscribeToPushNotifications: (data: SubscribeToPushNotificationDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/push-notification/subscription/me`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags connection-link-notification-controller
     * @name GetUnreadConnectionLinkNotificationsByProject
     * @request GET:/v1/notification/{projectId}/connection-link
     * @secure
     * @response `200` `(ConnectionLinkNotificationResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUnreadConnectionLinkNotificationsByProject: (projectId: string, params: RequestParams = {}) =>
      this.request<ConnectionLinkNotificationResponseDTO[], void>({
        path: `/v1/notification/${projectId}/connection-link`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name GetFlowNotifications
     * @request GET:/v1/flow
     * @secure
     * @response `200` `PageFlowNotificationByUserDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getFlowNotifications: (
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageFlowNotificationByUserDTO, void>({
        path: `/v1/flow`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name DeleteNotifications
     * @request DELETE:/v1/flow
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
    deleteNotifications: (data: DeleteFlowNotificationsDTO, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/flow`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name GetUnreadNotificationCount
     * @request GET:/v1/flow/count/unread
     * @secure
     * @response `200` `UnreadNotificationCountVO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getUnreadNotificationCount: (params: RequestParams = {}) =>
      this.request<UnreadNotificationCountVO, void>({
        path: `/v1/flow/count/unread`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags flow-controller
     * @name DeleteAllNotifications
     * @request DELETE:/v1/flow/all
     * @secure
     * @response `200` `void` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteAllNotifications: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/flow/all`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
