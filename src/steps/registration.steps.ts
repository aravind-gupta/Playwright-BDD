import { createBdd } from 'playwright-bdd';
import { test } from '../Fixture/test.fixture';
import { expect } from '@playwright/test';
import * as testData from '../Testdata/registration-data.json';

// Apne custom fixture wala test use karein
const { Given, When, Then } = createBdd(test);

Given('User navigates to the registration page', async ({ registrationAction }) => {
    await registrationAction.navigateToRegistration();
});

When('User fills the registration form with valid details', async ({ registrationAction }) => {
    const user = testData.newUser;
    // Har run me unique email generate karne ke liye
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
    // Action se text nikalenge
    const actualMessage = await registrationAction.getSuccessMessageText();
    
    // Assertion (expect) hamesha steps me rahega
    expect(actualMessage.trim()).toEqual(expectedMessage);
});