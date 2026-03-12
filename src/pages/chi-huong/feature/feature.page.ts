import { Page } from "@playwright/test";
import { C1Component } from "./components/c1.component";
import { C2Component } from "./components/c2.component";

export class FeaturePage {
    searchComponent: C1Component;
    tableComponent: C2Component;

    constructor(private page: Page) {
        this.searchComponent = new C1Component(this.page.locator(""));
        this.tableComponent = new C2Component(this.page.locator(""));
    }
}