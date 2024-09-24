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
