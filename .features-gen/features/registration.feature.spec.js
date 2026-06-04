// Generated from: features\registration.feature
import { test } from "../../src/Fixture/test.fixture.ts";

test.describe('User Registration on Demo Web Shop', () => {

  test('Successful new user registration', async ({ Given, When, Then, And, registrationAction }) => { 
    await Given('User navigates to the registration page', null, { registrationAction }); 
    await When('User fills the registration form with valid details', null, { registrationAction }); 
    await And('User submits the registration form', null, { registrationAction }); 
    await Then('User should see the registration success message "Your registration completed"', null, { registrationAction }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\registration.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the registration page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When User fills the registration form with valid details","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And User submits the registration form","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then User should see the registration success message \"Your registration completed\"","stepMatchArguments":[{"group":{"start":49,"value":"\"Your registration completed\"","children":[{"start":50,"value":"Your registration completed","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end