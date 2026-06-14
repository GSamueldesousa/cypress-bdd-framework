const { defineConfig } = require("cypress");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

async function setupNodeEvents(on, config) {
    await addCucumberPreprocessorPlugin(on, config);

    on(
        "file:preprocessor",
        createBundler({
            plugins: [createEsbuildPlugin(config)],
        })
    );

    return config;
}

module.exports = defineConfig({
    e2e: {
        specPattern: "cypress/e2e/features/**/*.feature",
        supportFile: "cypress/support/e2e.js",
        setupNodeEvents,
        baseUrl: "https://www.automationexercise.com",
        viewportWidth: 1280,
        viewportHeight: 800,
        video: false,
        screenshotOnRunFailure: true,
        pageLoadTimeout: 120000,
        defaultCommandTimeout: 10000,
        requestTimeout: 15000,
        responseTimeout: 15000,
        experimentalModifyObstructiveThirdPartyCode: true,
        env: {
            USER_EMAIL: "teste20266@teste.com.br",
            USER_PASSWORD: "teste@123",
            USER_NAME: "Teste Automation",
        },
    },
});