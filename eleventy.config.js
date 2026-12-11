export default function (config) {
  config.addPassthroughCopy({ "src/assets": "." });
  config.addPassthroughCopy("src/googlea99d071f9d017406.html");
  config.setNunjucksEnvironmentOptions({ autoescape: true });
  return { dir: { input: "src", output: "docs" }, templateFormats: ["njk"] };
}
