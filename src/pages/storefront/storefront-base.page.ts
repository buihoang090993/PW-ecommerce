
import { Page } from "@playwright/test";
import { BasePage } from "@pages/base.page";

export class StorefrontBasePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }
}