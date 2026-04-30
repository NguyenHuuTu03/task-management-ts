interface ObjectSearch {
  keyword: string;
  regex?: RegExp;
}

const searchHelper = (query: Record<string, any>): ObjectSearch => {
  const objectSearch: ObjectSearch = {
    keyword: "",
  };
  if (query.keyword) {
    objectSearch.keyword = query.keyword;
    objectSearch.regex = new RegExp(objectSearch.keyword, "i");
  }
  return objectSearch;
};
export default searchHelper;
