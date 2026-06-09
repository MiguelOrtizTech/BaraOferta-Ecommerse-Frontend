export interface PaginatedResponse<T> {
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalRecors: number;
  success: boolean;
  message: string;
  statusCode: number;
  data: T[];
}
