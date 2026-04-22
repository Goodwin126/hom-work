module.exports = {
  transformIgnorePatterns: [
    "node_modules/(?!(@reduxjs/toolkit|@standard-schema|@babel|lodash-es)/)",
  ],
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },
  moduleFileExtensions: ["js", "jsx", "ts", "tsx", "json", "node"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  testEnvironment: "jsdom",
  resetMocks: true,
};
