module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      // Must be listed last. Reanimated v4 moved the worklets transform to
      // this package (was `react-native-reanimated/plugin` in v3).
      'react-native-worklets/plugin',
    ],
  }
}
