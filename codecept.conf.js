exports.config = {
  tests: './implementation/*_test.js',
  output: './output',
  helpers: {
    WebDriver: {
      url: 'http://localhost',
      browser: 'chrome',
      restart: false,
      windowSize: '1200x900',
      smartWait: 5000,
      selenium: {
        start_process: true,
        host: 'localhost',
        port: 4444,
        path: '/'
      }
    }
  },
  include: {
    I: './steps_file.js'
  },
  gherkin: {
    features: './features/*.feature',
    steps: ['./implementation/steps.js']
  },
  plugins: {
    retryFailedStep: {
      enabled: true
    },
    screenshotOnFail: {
      enabled: true
    }
  },
  mocha: {},
  name: 'automation_assement'
};
