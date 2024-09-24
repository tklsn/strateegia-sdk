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
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  visibility: "PRIVATE" | "PUBLIC";
  questions: QuestionItemDTO[];
  references: ReferenceItemDTO[];
}

export interface Author {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
}

export interface Parent {
  id: string;
  title?: string;
  author?: Author;
  /** @format date-time */
  createdAt?: string;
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
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface ToolIdDTO {
  toolId: string;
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
  color: "PURPLE" | "BLUE" | "TEAL" | "ORANGE" | "MAGENTA" | "PINK" | "YELLOW";
  questions: QuestionItemDTO[];
  references: ReferenceItemDTO[];
  templateId?: string;
}

export interface UpdateToolVisibilityDTO {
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

export interface PageToolResponseDTO {
  /** @format int32 */
  totalPages?: number;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  size?: number;
  content?: ToolResponseDTO[];
  /** @format int32 */
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  pageable?: PageableObject;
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

export interface AccountPlanUsageVO {
  /** @format int32 */
  toolsCreated: number;
}
