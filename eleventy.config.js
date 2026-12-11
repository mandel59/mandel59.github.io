export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy("src/googlea99d071f9d017406.html");
  for (const file of ["sizes.min.css", "sand.min.css", "teal.min.css", "LICENSE"]) {
    config.addPassthroughCopy({ [`node_modules/open-props/${file}`]: `assets/open-props/${file}` });
  }
  config.setNunjucksEnvironmentOptions({ autoescape: true });
  return { dir: { input: "src", output: "docs" }, templateFormats: ["njk"] };
}
