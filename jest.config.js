module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./jest.setup.js'],
  transform: {
    '^.+\\.(js|jsx|ts|tsx|mjs)$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@emotion|styled-system|@styled-system|lucide-react-native|react-native-svg|react-native-screens|react-native-safe-area-context|@reduxjs/toolkit|react-redux|immer|reselect|@babel/runtime)/)',
  ],
};
