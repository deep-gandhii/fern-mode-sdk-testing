export interface ListWorkspacesRequest {
  /** Pagination cursor from previous response */
  cursor?: string;
  /** Number of workspaces per page */
  pageSize?: number;
}
