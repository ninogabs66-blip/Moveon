// Expo configuration for Moveon using Mapbox GL JS inside Expo Go's WebView.
module.exports = ({ config }) => ({
  ...config,
  android: {
    ...config.android,
    package: "com.ninogabs66.moveon",
  },
  plugins: [
    ...(config.plugins || []).filter((plugin) => {
      const name = Array.isArray(plugin) ? plugin[0] : plugin;
      return name !== "@rnmapbox/maps" && name !== "expo-location";
    }),
    [
      "expo-location",
      {
        locationWhenInUsePermission:
          "Moveon uses your location to show your position and set pickup points.",
      },
    ],
  ],
});
