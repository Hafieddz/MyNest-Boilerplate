export interface PaginationParams<C, W, O> {
  skip?: number;
  take?: number;
  cursor?: C;
  where?: W;
  orderBy?: O;
}
