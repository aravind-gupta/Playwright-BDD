import { createBdd } from 'playwright-bdd';
import { test } from '../Fixture/test.fixture';
import { expect } from '@playwright/test';
import * as testData from '../Testdata/registration-data.json';

const { Given, When, Then } = createBdd(test);

Given('User navigates to the registration page', async ({ registrationAction }) => {
    await registrationAction.navigateToRegistration();
});

When('User fills the registration form with valid details', async ({ registrationAction }) => {
    const user = testData.newUser;
    const uniqueEmail = user.email.replace('@', `+${Date.now()}@`); 
    
    await registrationAction.fillRegistrationForm(
        user.firstName, 
        user.lastName, 
        uniqueEmail, 
        user.password
    );
});

When('User submits the registration form', async ({ registrationAction }) => {
    await registrationAction.submitForm();
});

Then('User should see the registration success message {string}', async ({ registrationAction }, expectedMessage) => {
    const actualMessage = await registrationAction.getSuccessMessageText();
    
    expect(actualMessage.trim()).toEqual(expectedMessage);
});