import { test } from "@fixtures/config.fixture";

test.describe("Login success test suite", { tag: ["@AUTH"] }, async () => {
    test("Test 1: Login success with normal user using email", {
        tag: ["@Case_01", "@AUTH", "@UI", "@SMOKE"]
    }, async ({ config }) => {
        console.log("Config đã merge:", config);
    });

    test("Test 2: Login success with normal user using username", {
        tag: ["@Case_02", "@AUTH", "@UI", "@SMOKE"]
    }, async ({ config }) => {
        console.log("Config đã merge:", config);
    });

    test("Test 3: Login success with admin user using email", {
        tag: ["@Case_03", "@AUTH", "@UI", "@SMOKE"]
    }, async ({ config }) => {
        console.log("Config đã merge:", config);
    });

    test("Test 4: Login success with admin user using username", {
        tag: ["@Case_04", "@AUTH", "@UI", "@SMOKE"]
    }, async ({ config }) => {
        console.log("Config đã merge:", config);
    });
})