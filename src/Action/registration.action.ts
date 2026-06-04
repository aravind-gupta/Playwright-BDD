import { RegistrationPage } from '../Page/registration.page';
import { Page } from '@playwright/test';

export class RegistrationAction {
    private registrationPage: RegistrationPage;

    constructor(page: Page) {
        this.registrationPage = new RegistrationPage(page);
    }

    async navigateToRegistration() {
        await this.registrationPage.page.goto('https://demowebshop.tricentis.com/register');
    }

    async fillRegistrationForm(firstName: string, lastName: string, email: string, pass: string) {
        await this.registrationPage.checkradiobutton.click();
        await this.registrationPage.firstname.fill(firstName);
        await this.registrationPage.lastname.fill(lastName);
        await this.registrationPage.email.fill(email);
        await this.registrationPage.password.fill(pass);
        await this.registrationPage.confirmpassword.fill(pass);
    }

    async submitForm() {
        await this.registrationPage.submitbutton.click();
    }

    async getSuccessMessageText(): Promise<string> {
        return await this.registrationPage.successMessage.innerText();
    }
}