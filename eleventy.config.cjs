module.exports = function (config) {
  for (const asset of ["images", "favicon.svg", "CNAME", "portfolio.css", "script.js"]) {
    config.addPassthroughCopy(asset);
  }
  config.addCollection("notes", api => api.getFilteredByTag("post").sort((a, b) => b.data.order - a.data.order));
  return { dir: { input: "site", output: "_site" }, htmlTemplateEngine: "njk", markdownTemplateEngine: "njk" };
};
