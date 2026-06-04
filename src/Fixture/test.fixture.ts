import { test as base } from 'playwright-bdd';
import { RegistrationAction } from '../Action/registration.action';

type MyFixtures = {
    registrationAction: RegistrationAction;
};

export const test = base.extend<MyFixtures>({
    registrationAction: async ({ page }, use) => {
        await use(new RegistrationAction(page));
    },
});