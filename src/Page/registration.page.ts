import { Locator, Page } from '@playwright/test';

export class RegistrationPage {
    readonly page: Page;
    readonly title: Locator;
    readonly checkradiobutton: Locator;
    readonly firstname: Locator;
    readonly lastname: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmpassword: Locator;
    readonly submitbutton: Locator;
    readonly successMessage: Locator; 
    
    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('//div[@class="page-title"]'); 
        this.checkradiobutton = page.locator('//input[@id="gender-male"]');
        this.firstname = page.locator('//input[@id="FirstName"]');
        this.lastname = page.locator('//input[@id="LastName"]');
        this.email = page.locator('//input[@id="Email"]');
        this.password = page.locator('//input[@id="Password"]');
        this.confirmpassword = page.locator('//input[@id="ConfirmPassword"]');
        this.submitbutton = page.locator('//input[@id="register-button"]');
        this.successMessage = page.locator('.result');
    }
}