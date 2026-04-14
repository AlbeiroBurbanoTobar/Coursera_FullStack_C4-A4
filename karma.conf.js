const path = require('path')

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: ['src/app/store/read-now.reducer.spec.ts'],
    preprocessors: {
      'src/app/store/read-now.reducer.spec.ts': ['webpack'],
    },
    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: {
        extensions: ['.ts', '.js'],
        alias: {
          '~': path.resolve(__dirname, 'src'),
        },
      },
      module: {
        rules: [
          {
            test: /\.ts$/,
            exclude: /node_modules/,
            use: {
              loader: 'ts-loader',
              options: {
                configFile: 'tsconfig.spec.json',
              },
            },
          },
        ],
      },
    },
    webpackMiddleware: {
      stats: 'errors-only',
    },
    reporters: ['progress', 'junit'],
    browsers: ['jsdom'],
    singleRun: true,
    autoWatch: false,
    client: {
      clearContext: false,
    },
    junitReporter: {
      outputDir: 'test-results/junit',
      outputFile: 'unit-tests.xml',
      useBrowserName: false,
      suite: 'mobilecourse',
    },
    plugins: ['karma-jasmine', 'karma-jsdom-launcher', 'karma-junit-reporter', 'karma-webpack'],
  })
}
