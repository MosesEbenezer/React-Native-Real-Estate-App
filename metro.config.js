const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Restore bundling for common image/font types
config.resolver.assetExts.push(
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "ttf",
  "otf"
);

module.exports = withNativeWind(config, { input: "./app/global.css" });
