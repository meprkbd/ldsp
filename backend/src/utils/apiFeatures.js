export default class ApiFeatures {
  constructor(data, queryString) {
    this.data = data;
    this.queryString = queryString;
  }

  search(fields = ["title", "summary", "type"]) {
    const keyword = this.queryString.keyword?.toLowerCase();
    if (keyword) {
      this.data = this.data.filter((doc) =>
        fields.some((field) => doc[field]?.toLowerCase().includes(keyword))
      );
    }
    return this;
  }
}
