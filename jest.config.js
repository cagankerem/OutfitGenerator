// React Native Reusables ships JSX in @rn-primitives JavaScript files.
const { transformIgnorePatterns } = require('jest-expo/jest-preset');
const nativeTransforms = transformIgnorePatterns.map((pattern) =>
  pattern.replace('react-native|', 'react-native|@rn-primitives/|'),
);

/** @type {import('jest').Config} */
module.exports = {
  projects: ['ios', 'android'].map((platform) => ({
    preset: `jest-expo/${platform}`,
    transformIgnorePatterns: nativeTransforms,
  })),
  watchman: false,
};
