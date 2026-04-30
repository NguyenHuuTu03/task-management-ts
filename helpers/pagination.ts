interface ObjectPagination {
  currentPage: number;
  limitItem: number;
  totalPage?: number;
  skipItem?: number;
}
const paginationHelper = (
  objectPagination: ObjectPagination,
  query: Record<string, any>,
  countRecords: number,
): ObjectPagination => {
  if (query.page) {
    objectPagination.currentPage = parseInt(query.page);
  }
  if (query.limit) {
    objectPagination.limitItem = parseInt(query.limit);
  }
  objectPagination.totalPage = Math.ceil(
    countRecords / objectPagination.limitItem,
  );
  objectPagination.skipItem =
    (objectPagination.currentPage - 1) * objectPagination.limitItem;
  return objectPagination;
};
export default paginationHelper;
