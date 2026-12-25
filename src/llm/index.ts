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

export interface Configuration {
  model?: string;
  /** @format int32 */
  max_tokens?: number;
  /** @format double */
  temperature?: number;
}

export interface UpdatePromptModelRequest {
  id?: string;
  title?: string;
  description?: string;
  prompt?: string;
  has_parameters?: boolean;
  configuration?: Configuration;
}

export interface PromptModelResponse {
  id?: string;
  title?: string;
  description?: string;
  prompt?: string;
  has_parameters?: boolean;
  created_by?: string;
}

export type AssistantRequesterDTO = RequesterDTO;

export interface PromptEnqueueRequest {
  /** @minLength 1 */
  prompt: string;
  requester: AssistantRequesterDTO | UserRequesterDTO;
}

export interface RequesterDTO {
  requester_id?: string;
  type: string;
}

export type UserRequesterDTO = RequesterDTO;

export interface PromptEnqueueResponse {
  id?: string;
  status?: string;
  prompt?: string;
  prompt_response?: string;
  created_by?: string;
}

export interface PromptModelEnqueueRequest {
  /** @minLength 1 */
  prompt_model_id: string;
  requester: AssistantRequesterDTO | UserRequesterDTO;
  arguments?: Record<string, string>;
}

export interface STTJobStatusResponse {
  job_id?: string;
  status?: string;
  /** @format int32 */
  duration_seconds?: number;
  /** @format int32 */
  credits_charged?: number;
  model_used?: string;
  output?: STTOutputDTO;
  error?: string;
  warnings?: string[];
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  finished_at?: string;
}

export interface STTOutputDTO {
  text?: string;
  segments?: SegmentDTO[];
  subtitles?: string;
}

export interface SegmentDTO {
  /** @format int32 */
  id?: number;
  /** @format int32 */
  seek?: number;
  /** @format double */
  start?: number;
  /** @format double */
  end?: number;
  text?: string;
  tokens?: number[];
  /** @format double */
  temperature?: number;
  /** @format double */
  avg_logprob?: number;
  /** @format double */
  compression_ratio?: number;
  /** @format double */
  no_speech_prob?: number;
}

export interface CreatePromptModelRequest {
  title?: string;
  description?: string;
  prompt?: string;
  has_parameters?: boolean;
  configuration?: Configuration;
}

export interface PromptModelRequest {
  arguments?: Record<string, string>;
}

export interface PromptResponse {
  response?: string;
}

export interface PromptRequest {
  /** @minLength 1 */
  prompt: string;
  /**
   * @format int32
   * @min 0
   * @max 4096
   */
  tokens?: number;
  /**
   * @format double
   * @min 0
   * @max 2
   */
  temperature?: number;
}

export interface JourneyChatMessageRequest {
  message?: string;
  project_id?: string;
  map_id?: string;
  previous_chat_room_id?: string;
}

export interface JourneyChatMessageResponse {
  chat_room_id?: string;
  message?: string;
  /** @format int32 */
  available_tokens?: number;
  tools_used?: string[];
}

export namespace V1 {
  /**
   * No description
   * @tags prompt-model-rest-controller
   * @name FindAll
   * @request GET:/v1/prompts-models
   * @secure
   * @response `200` `(PromptModelResponse)[]` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace FindAll {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PromptModelResponse[];
  }

  /**
   * No description
   * @tags prompt-model-rest-controller
   * @name Update
   * @request PUT:/v1/prompts-models
   * @secure
   * @response `200` `PromptModelResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace Update {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpdatePromptModelRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptModelResponse;
  }

  /**
   * No description
   * @tags prompt-model-rest-controller
   * @name Save
   * @request POST:/v1/prompts-models
   * @secure
   * @response `200` `PromptModelResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace Save {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePromptModelRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptModelResponse;
  }

  /**
   * No description
   * @tags prompt-queue-rest-controller
   * @name EnqueuePrompt1
   * @request POST:/v1/queue/enqueue/prompt
   * @secure
   * @response `200` `PromptEnqueueResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace EnqueuePrompt1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = PromptEnqueueRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptEnqueueResponse;
  }

  /**
   * No description
   * @tags prompt-queue-rest-controller
   * @name EnqueueModelPrompt1
   * @request POST:/v1/queue/enqueue/model-prompt
   * @secure
   * @response `200` `PromptEnqueueResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace EnqueueModelPrompt1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = PromptModelEnqueueRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptEnqueueResponse;
  }

  /**
   * No description
   * @tags stt-job-rest-controller
   * @name SubmitJob
   * @request POST:/v1/stt/jobs
   * @secure
   * @response `200` `STTJobStatusResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace SubmitJob {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = {
      /** @format binary */
      file: File;
      durationSeconds: string;
      mode: string;
      responseFormat: string;
      language?: string;
      prompt?: string;
      idempotencyKey?: string;
    };
    export type RequestHeaders = {};
    export type ResponseBody = STTJobStatusResponse;
  }

  /**
   * No description
   * @tags llm-controller
   * @name ExecutePromptModel
   * @request POST:/v1/llm/model/{modelId}
   * @secure
   * @response `200` `PromptResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace ExecutePromptModel {
    export type RequestParams = {
      modelId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PromptModelRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptResponse;
  }

  /**
   * No description
   * @tags llm-controller
   * @name ExecutePrompt
   * @request POST:/v1/llm
   * @secure
   * @response `200` `PromptResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace ExecutePrompt {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = PromptRequest;
    export type RequestHeaders = {};
    export type ResponseBody = PromptResponse;
  }

  /**
   * No description
   * @tags journey-chat-rest-controller
   * @name SendMessage
   * @request POST:/v1/journey-chat/{chatRoomId}/messages
   * @secure
   * @response `200` `JourneyChatMessageResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace SendMessage {
    export type RequestParams = {
      chatRoomId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = JourneyChatMessageRequest;
    export type RequestHeaders = {};
    export type ResponseBody = JourneyChatMessageResponse;
  }

  /**
   * No description
   * @tags stt-job-rest-controller
   * @name GetJobStatus
   * @request GET:/v1/stt/jobs/{jobId}
   * @secure
   * @response `200` `STTJobStatusResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace GetJobStatus {
    export type RequestParams = {
      jobId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = STTJobStatusResponse;
  }

  /**
   * No description
   * @tags prompt-queue-rest-controller
   * @name GetQueueElement
   * @request GET:/v1/queue/{id}
   * @secure
   * @response `200` `PromptEnqueueResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace GetQueueElement {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PromptEnqueueResponse;
  }

  /**
   * No description
   * @tags prompt-model-rest-controller
   * @name FindById
   * @request GET:/v1/prompts-models/{id}
   * @secure
   * @response `200` `PromptModelResponse` OK
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
   */
  export namespace FindById {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PromptModelResponse;
  }

  /**
   * No description
   * @tags prompt-model-rest-controller
   * @name DeleteById
   * @request DELETE:/v1/prompts-models/{id}
   * @secure
   * @response `202` `void` Accepted
   * @response `400` `Record<string,any>` Bad Request
   * @response `401` `void` user not authenticated
   * @response `402` `Record<string,any>` Payment Required
   * @response `403` `Record<string,any>` Forbidden
   * @response `404` `Record<string,any>` Not Found
   * @response `409` `Record<string,any>` Conflict
   * @response `413` `Record<string,any>` Payload Too Large
   * @response `429` `void` api rate limit exceeded
   * @response `500` `Record<string,any>` Internal Server Error
   * @response `504` `Record<string,any>` Gateway Timeout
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
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/llm",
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
 * @title sp-service-llm
 * @version 0.0.1
 * @license Apache 2.0 (http://www.apache.org/licenses/LICENSE-2.0.html)
 * @termsOfService https://strateegiadocs.notion.site/strateegia-API-beta-73475ee1738348379d9de34433924539
 * @baseUrl https://api.strateegia.digital/llm
 * @contact Suporte Strateegia <support@strateegia.digital> (https://strateegia.digital)
 *
 * Services refering to LLM engines
 */
export class Llm<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags prompt-model-rest-controller
     * @name FindAll
     * @request GET:/v1/prompts-models
     * @secure
     * @response `200` `(PromptModelResponse)[]` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    findAll: (params: RequestParams = {}) =>
      this.request<PromptModelResponse[], Record<string, any> | void>({
        path: `/v1/prompts-models`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-model-rest-controller
     * @name Update
     * @request PUT:/v1/prompts-models
     * @secure
     * @response `200` `PromptModelResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    update: (data: UpdatePromptModelRequest, params: RequestParams = {}) =>
      this.request<PromptModelResponse, Record<string, any> | void>({
        path: `/v1/prompts-models`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-model-rest-controller
     * @name Save
     * @request POST:/v1/prompts-models
     * @secure
     * @response `200` `PromptModelResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    save: (data: CreatePromptModelRequest, params: RequestParams = {}) =>
      this.request<PromptModelResponse, Record<string, any> | void>({
        path: `/v1/prompts-models`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-queue-rest-controller
     * @name EnqueuePrompt1
     * @request POST:/v1/queue/enqueue/prompt
     * @secure
     * @response `200` `PromptEnqueueResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    enqueuePrompt1: (data: PromptEnqueueRequest, params: RequestParams = {}) =>
      this.request<PromptEnqueueResponse, Record<string, any> | void>({
        path: `/v1/queue/enqueue/prompt`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-queue-rest-controller
     * @name EnqueueModelPrompt1
     * @request POST:/v1/queue/enqueue/model-prompt
     * @secure
     * @response `200` `PromptEnqueueResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    enqueueModelPrompt1: (data: PromptModelEnqueueRequest, params: RequestParams = {}) =>
      this.request<PromptEnqueueResponse, Record<string, any> | void>({
        path: `/v1/queue/enqueue/model-prompt`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags stt-job-rest-controller
     * @name SubmitJob
     * @request POST:/v1/stt/jobs
     * @secure
     * @response `200` `STTJobStatusResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    submitJob: (
      data: {
        /** @format binary */
        file: File;
        durationSeconds: string;
        mode: string;
        responseFormat: string;
        language?: string;
        prompt?: string;
        idempotencyKey?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<STTJobStatusResponse, Record<string, any> | void>({
        path: `/v1/stt/jobs`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags llm-controller
     * @name ExecutePromptModel
     * @request POST:/v1/llm/model/{modelId}
     * @secure
     * @response `200` `PromptResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    executePromptModel: (modelId: string, data: PromptModelRequest, params: RequestParams = {}) =>
      this.request<PromptResponse, Record<string, any> | void>({
        path: `/v1/llm/model/${modelId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags llm-controller
     * @name ExecutePrompt
     * @request POST:/v1/llm
     * @secure
     * @response `200` `PromptResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    executePrompt: (data: PromptRequest, params: RequestParams = {}) =>
      this.request<PromptResponse, Record<string, any> | void>({
        path: `/v1/llm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags journey-chat-rest-controller
     * @name SendMessage
     * @request POST:/v1/journey-chat/{chatRoomId}/messages
     * @secure
     * @response `200` `JourneyChatMessageResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    sendMessage: (chatRoomId: string, data: JourneyChatMessageRequest, params: RequestParams = {}) =>
      this.request<JourneyChatMessageResponse, Record<string, any> | void>({
        path: `/v1/journey-chat/${chatRoomId}/messages`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags stt-job-rest-controller
     * @name GetJobStatus
     * @request GET:/v1/stt/jobs/{jobId}
     * @secure
     * @response `200` `STTJobStatusResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    getJobStatus: (jobId: string, params: RequestParams = {}) =>
      this.request<STTJobStatusResponse, Record<string, any> | void>({
        path: `/v1/stt/jobs/${jobId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-queue-rest-controller
     * @name GetQueueElement
     * @request GET:/v1/queue/{id}
     * @secure
     * @response `200` `PromptEnqueueResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    getQueueElement: (id: string, params: RequestParams = {}) =>
      this.request<PromptEnqueueResponse, Record<string, any> | void>({
        path: `/v1/queue/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-model-rest-controller
     * @name FindById
     * @request GET:/v1/prompts-models/{id}
     * @secure
     * @response `200` `PromptModelResponse` OK
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    findById: (id: string, params: RequestParams = {}) =>
      this.request<PromptModelResponse, Record<string, any> | void>({
        path: `/v1/prompts-models/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags prompt-model-rest-controller
     * @name DeleteById
     * @request DELETE:/v1/prompts-models/{id}
     * @secure
     * @response `202` `void` Accepted
     * @response `400` `Record<string,any>` Bad Request
     * @response `401` `void` user not authenticated
     * @response `402` `Record<string,any>` Payment Required
     * @response `403` `Record<string,any>` Forbidden
     * @response `404` `Record<string,any>` Not Found
     * @response `409` `Record<string,any>` Conflict
     * @response `413` `Record<string,any>` Payload Too Large
     * @response `429` `void` api rate limit exceeded
     * @response `500` `Record<string,any>` Internal Server Error
     * @response `504` `Record<string,any>` Gateway Timeout
     */
    deleteById: (id: string, params: RequestParams = {}) =>
      this.request<void, Record<string, any> | void>({
        path: `/v1/prompts-models/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
