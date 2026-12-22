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

export interface QuestionItemDTO {
  /**
   * @minLength 0
   * @maxLength 1000
   */
  question: string;
  id?: string;
}

export interface ReferenceItemDTO {
  /**
   * @minLength 0
   * @maxLength 1000
   */
  description: string;
  url: string;
}

export interface UpdateToolDTO {
  /**
   * @minLength 0
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 1000
   */
  description?: string;
  /**
   * @minLength 0
   * @maxLength 20000
   */
  introduction?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  /** @minItems 1 */
  questions: QuestionItemDTO[];
  references: ReferenceItemDTO[];
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatar_url?: string;
}

export interface Parent {
  id: string;
  title?: string;
  author?: Author;
  /** @format date-time */
  created_at?: string;
}

export interface QuestionItem {
  question: string;
  id?: string;
}

export interface ReferenceItem {
  description: string;
  url: string;
}

export interface ToolResponseDTO {
  id?: string;
  title: string;
  introduction?: string;
  description?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  author: Author;
  questions: QuestionItem[];
  references: ReferenceItem[];
  /** @format int64 */
  version?: number;
  parent?: Parent;
  /** @format int64 */
  downloads?: number;
  /** @format date-time */
  created_at?: string;
  /** @format date-time */
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  has_liked?: boolean;
  /** @format int64 */
  likes_count: number;
}

export interface ToolIdDTO {
  tool_id: string;
}

export interface ToolLikeResponseDTO {
  liked: boolean;
  /** @format int64 */
  total_likes: number;
}

export interface ToolCommentRequestDTO {
  /**
   * @minLength 0
   * @maxLength 5000
   */
  text: string;
}

export interface ToolCommentResponseDTO {
  id: string;
  tool_id: string;
  author_id: string;
  author_name?: string;
  author_username?: string;
  text: string;
  /** @format date-time */
  created_at: string;
  /** @format date-time */
  updated_at?: string;
  avatar_url?: string;
}

export interface CreateToolDTO {
  /**
   * @minLength 0
   * @maxLength 100
   */
  title: string;
  /**
   * @minLength 0
   * @maxLength 1000
   */
  description?: string;
  /**
   * @minLength 0
   * @maxLength 20000
   */
  introduction?: string;
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  /** @minItems 1 */
  questions: QuestionItemDTO[];
  references: ReferenceItemDTO[];
  template_id?: string;
}

export interface UpdateToolVisibilityDTO {
  visibility: "PRIVATE" | "PUBLIC";
}

export interface UpdateToolCommentRequestDTO {
  /**
   * @minLength 0
   * @maxLength 5000
   */
  text: string;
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

export interface PageToolCommentResponseDTO {
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  total_pages?: number;
  /** @format int32 */
  size?: number;
  content?: ToolCommentResponseDTO[];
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
  page_size?: number;
  /** @format int32 */
  page_number?: number;
  unpaged?: boolean;
}

export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface PageToolResponseDTO {
  /** @format int64 */
  total_elements?: number;
  /** @format int32 */
  total_pages?: number;
  /** @format int32 */
  size?: number;
  content?: ToolResponseDTO[];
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

export interface AccountPlanUsageVO {
  /** @format int32 */
  tools_created: number;
}

export namespace V1 {
  /**
   * No description
   * @tags tool-controller
   * @name GetById
   * @request GET:/v1/tool/{id}
   * @secure
   * @response `200` `ToolResponseDTO` OK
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
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Update
   * @request PUT:/v1/tool/{id}
   * @secure
   * @response `200` `ToolResponseDTO` OK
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
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateToolDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Delete
   * @request DELETE:/v1/tool/{id}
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
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags tool-controller
   * @name GetById1
   * @request GET:/v1/kit/{id}
   * @secure
   * @response `200` `ToolResponseDTO` OK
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
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Update1
   * @request PUT:/v1/kit/{id}
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Update1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateToolDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Delete1
   * @request DELETE:/v1/kit/{id}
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
   * @tags toolbox-controller
   * @name GetToolsFromToolbox
   * @request GET:/v1/toolbox
   * @secure
   * @response `200` `(ToolResponseDTO)[]` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetToolsFromToolbox {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO[];
  }

  /**
   * No description
   * @tags toolbox-controller
   * @name CreateToolbox
   * @request POST:/v1/toolbox
   * @secure
   * @response `201` `(ToolResponseDTO)[]` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace CreateToolbox {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO[];
  }

  /**
   * No description
   * @tags toolbox-controller
   * @name AddToolOnToolbox
   * @request POST:/v1/toolbox/tool
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddToolOnToolbox {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ToolIdDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags toolbox-controller
   * @name AddToolOnToolbox1
   * @request POST:/v1/toolbox/kit
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddToolOnToolbox1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ToolIdDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name ToggleLike
   * @request POST:/v1/tool/{id}/likes/toggle
   * @deprecated
   * @secure
   * @response `200` `ToolLikeResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ToggleLike {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolLikeResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name ToggleLike1
   * @request POST:/v1/kit/{id}/likes/toggle
   * @deprecated
   * @secure
   * @response `200` `ToolLikeResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ToggleLike1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolLikeResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name LikeTool
   * @request POST:/v1/tool/{id}/like
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace LikeTool {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name UnlikeTool
   * @request DELETE:/v1/tool/{id}/like
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UnlikeTool {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name LikeTool1
   * @request POST:/v1/kit/{id}/like
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace LikeTool1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name UnlikeTool1
   * @request DELETE:/v1/kit/{id}/like
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UnlikeTool1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Duplicate
   * @request POST:/v1/tool/{id}/copy
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Duplicate {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Duplicate1
   * @request POST:/v1/kit/{id}/copy
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Duplicate1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name ListComments
   * @request GET:/v1/tool/{id}/comments
   * @secure
   * @response `200` `PageToolCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListComments {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name AddComment
   * @request POST:/v1/tool/{id}/comments
   * @secure
   * @response `201` `ToolCommentResponseDTO` Created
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
    export type RequestBody = ToolCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name ListComments1
   * @request GET:/v1/kit/{id}/comments
   * @secure
   * @response `200` `PageToolCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace ListComments1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name AddComment1
   * @request POST:/v1/kit/{id}/comments
   * @secure
   * @response `201` `ToolCommentResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace AddComment1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = ToolCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name GetAllMyTools
   * @request GET:/v1/tool
   * @secure
   * @response `200` `PageToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllMyTools {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      visibility?: "PRIVATE" | "PUBLIC";
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Create
   * @request POST:/v1/tool
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Create {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateToolDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name GetAllMyTools1
   * @request GET:/v1/kit
   * @secure
   * @response `200` `PageToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllMyTools1 {
    export type RequestParams = {};
    export type RequestQuery = {
      title?: string;
      color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
      visibility?: "PRIVATE" | "PUBLIC";
      pageable: Pageable;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name Create1
   * @request POST:/v1/kit
   * @secure
   * @response `201` `ToolResponseDTO` Created
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace Create1 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateToolDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name UpdateVisibility
   * @request PATCH:/v1/tool/{id}/visibility
   * @secure
   * @response `200` `ToolResponseDTO` OK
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
    export type RequestBody = UpdateToolVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name UpdateVisibility1
   * @request PATCH:/v1/kit/{id}/visibility
   * @secure
   * @response `200` `ToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateVisibility1 {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateToolVisibilityDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name DeleteComment
   * @request DELETE:/v1/tool/{id}/comments/{commentId}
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
      id: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name UpdateComment
   * @request PATCH:/v1/tool/{id}/comments/{commentId}
   * @secure
   * @response `200` `ToolCommentResponseDTO` OK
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
      id: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateToolCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name DeleteComment1
   * @request DELETE:/v1/kit/{id}/comments/{commentId}
   * @secure
   * @response `204` `void` No Content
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
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags tool-comment-controller
   * @name UpdateComment1
   * @request PATCH:/v1/kit/{id}/comments/{commentId}
   * @secure
   * @response `200` `ToolCommentResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `422` `void` server cannot process this request
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace UpdateComment1 {
    export type RequestParams = {
      id: string;
      commentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateToolCommentRequestDTO;
    export type RequestHeaders = {};
    export type ResponseBody = ToolCommentResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name GetAllExplore
   * @request GET:/v1/tool/explore
   * @secure
   * @response `200` `PageToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllExplore {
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
    export type ResponseBody = PageToolResponseDTO;
  }

  /**
   * No description
   * @tags tool-controller
   * @name GetAllExplore1
   * @request GET:/v1/kit/explore
   * @secure
   * @response `200` `PageToolResponseDTO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetAllExplore1 {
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
    export type ResponseBody = PageToolResponseDTO;
  }

  /**
   * No description
   * @tags account-plan-limit-controller
   * @name GetPlanUsage
   * @request GET:/v1/me/plan-usage
   * @secure
   * @response `200` `AccountPlanUsageVO` OK
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace GetPlanUsage {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AccountPlanUsageVO;
  }

  /**
   * No description
   * @tags toolbox-controller
   * @name RemoveToolFromToolbox
   * @request DELETE:/v1/toolbox/tool/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveToolFromToolbox {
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
   * @tags toolbox-controller
   * @name RemoveToolFromToolbox1
   * @request DELETE:/v1/toolbox/kit/{id}
   * @secure
   * @response `204` `void` No Content
   * @response `400` `void` bad request
   * @response `401` `void` user not authenticated
   * @response `403` `void` user not authorized to access this resource
   * @response `409` `void` Conflict
   * @response `429` `void` api rate limit exceeded
   * @response `500` `void` Internal Server Error
   */
  export namespace RemoveToolFromToolbox1 {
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
      baseURL: axiosConfig.baseURL || "https://api.strateegia.digital/tools",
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
 * @title Strateegia Tools - Api Documentation
 * @version 2.3.2
 * @license
 * @baseUrl https://api.strateegia.digital/tools
 * @contact support@strateegia.digital <Suporte Strateegia> (https://strateegia.digital)
 *
 * Services referring to tools of the strateegia.digital platform
 */
export class Tools<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags tool-controller
     * @name GetById
     * @request GET:/v1/tool/{id}
     * @secure
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `(ToolResponseDTO)[]` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `201` `(ToolResponseDTO)[]` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @name ToggleLike
     * @request POST:/v1/tool/{id}/likes/toggle
     * @deprecated
     * @secure
     * @response `200` `ToolLikeResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    toggleLike: (id: string, params: RequestParams = {}) =>
      this.request<ToolLikeResponseDTO, void>({
        path: `/v1/tool/${id}/likes/toggle`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name ToggleLike1
     * @request POST:/v1/kit/{id}/likes/toggle
     * @deprecated
     * @secure
     * @response `200` `ToolLikeResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    toggleLike1: (id: string, params: RequestParams = {}) =>
      this.request<ToolLikeResponseDTO, void>({
        path: `/v1/kit/${id}/likes/toggle`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name LikeTool
     * @request POST:/v1/tool/{id}/like
     * @secure
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    likeTool: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}/like`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name UnlikeTool
     * @request DELETE:/v1/tool/{id}/like
     * @secure
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unlikeTool: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/tool/${id}/like`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name LikeTool1
     * @request POST:/v1/kit/{id}/like
     * @secure
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    likeTool1: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}/like`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name UnlikeTool1
     * @request DELETE:/v1/kit/{id}/like
     * @secure
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    unlikeTool1: (id: string, params: RequestParams = {}) =>
      this.request<ToolResponseDTO, void>({
        path: `/v1/kit/${id}/like`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-controller
     * @name Duplicate
     * @request POST:/v1/tool/{id}/copy
     * @secure
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @tags tool-comment-controller
     * @name ListComments
     * @request GET:/v1/tool/{id}/comments
     * @secure
     * @response `200` `PageToolCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listComments: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageToolCommentResponseDTO, void>({
        path: `/v1/tool/${id}/comments`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name AddComment
     * @request POST:/v1/tool/{id}/comments
     * @secure
     * @response `201` `ToolCommentResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addComment: (id: string, data: ToolCommentRequestDTO, params: RequestParams = {}) =>
      this.request<ToolCommentResponseDTO, void>({
        path: `/v1/tool/${id}/comments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name ListComments1
     * @request GET:/v1/kit/{id}/comments
     * @secure
     * @response `200` `PageToolCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    listComments1: (
      id: string,
      query: {
        pageable: Pageable;
      },
      params: RequestParams = {},
    ) =>
      this.request<PageToolCommentResponseDTO, void>({
        path: `/v1/kit/${id}/comments`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name AddComment1
     * @request POST:/v1/kit/{id}/comments
     * @secure
     * @response `201` `ToolCommentResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    addComment1: (id: string, data: ToolCommentRequestDTO, params: RequestParams = {}) =>
      this.request<ToolCommentResponseDTO, void>({
        path: `/v1/kit/${id}/comments`,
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
     * @name GetAllMyTools
     * @request GET:/v1/tool
     * @secure
     * @response `200` `PageToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllMyTools: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        visibility?: "PRIVATE" | "PUBLIC";
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `PageToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllMyTools1: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        visibility?: "PRIVATE" | "PUBLIC";
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `201` `ToolResponseDTO` Created
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateVisibility: (id: string, data: UpdateToolVisibilityDTO, params: RequestParams = {}) =>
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
     * @response `200` `ToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateVisibility1: (id: string, data: UpdateToolVisibilityDTO, params: RequestParams = {}) =>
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
     * @tags tool-comment-controller
     * @name DeleteComment
     * @request DELETE:/v1/tool/{id}/comments/{commentId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteComment: (id: string, commentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/tool/${id}/comments/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name UpdateComment
     * @request PATCH:/v1/tool/{id}/comments/{commentId}
     * @secure
     * @response `200` `ToolCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateComment: (id: string, commentId: string, data: UpdateToolCommentRequestDTO, params: RequestParams = {}) =>
      this.request<ToolCommentResponseDTO, void>({
        path: `/v1/tool/${id}/comments/${commentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name DeleteComment1
     * @request DELETE:/v1/kit/{id}/comments/{commentId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    deleteComment1: (id: string, commentId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/kit/${id}/comments/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags tool-comment-controller
     * @name UpdateComment1
     * @request PATCH:/v1/kit/{id}/comments/{commentId}
     * @secure
     * @response `200` `ToolCommentResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `422` `void` server cannot process this request
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    updateComment1: (id: string, commentId: string, data: UpdateToolCommentRequestDTO, params: RequestParams = {}) =>
      this.request<ToolCommentResponseDTO, void>({
        path: `/v1/kit/${id}/comments/${commentId}`,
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
     * @response `200` `PageToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllExplore: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        official?: boolean;
        createdBy?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `200` `PageToolResponseDTO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
     */
    getAllExplore1: (
      query: {
        title?: string;
        color?: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
        official?: boolean;
        createdBy?: string;
        pageable: Pageable;
      },
      params: RequestParams = {},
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
     * @response `200` `AccountPlanUsageVO` OK
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
     * @response `204` `void` No Content
     * @response `400` `void` bad request
     * @response `401` `void` user not authenticated
     * @response `403` `void` user not authorized to access this resource
     * @response `409` `void` Conflict
     * @response `429` `void` api rate limit exceeded
     * @response `500` `void` Internal Server Error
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
