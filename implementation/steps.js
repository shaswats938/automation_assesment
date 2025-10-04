const { I } = inject();

let registeredUsername = '';
let registeredPassword = '';

Given('I am on the registration page', () => {
  I.amOnPage('https://parabank.parasoft.com/parabank/register.htm');
});

When('I enter registration details', () => {
  const randomNum = Math.floor(Math.random() * 10000);
  const randomPhone = Math.floor(Math.random() * 9000000000) + 1000000000;
  registeredUsername = 'testuser' + randomNum;
  registeredPassword = 'password' + randomNum;
  I.fillField('//*[@name="customer.firstName"]', 'Test');
  I.fillField('//*[@name="customer.lastName"]', 'User');
  I.fillField('//*[@name="customer.address.street"]', '123 Test St');
  I.fillField('//*[@name="customer.address.city"]', 'TestCity');
  I.fillField('//*[@name="customer.address.state"]', 'TS');
  I.fillField('//*[@name="customer.address.zipCode"]', '12345');
  I.fillField('//*[@name="customer.phoneNumber"]', randomPhone.toString());
  I.fillField('//*[@name="customer.ssn"]', '123-45-6789');
  I.fillField('//*[@name="customer.username"]', registeredUsername);
  I.fillField('//*[@name="customer.password"]', registeredPassword);
  I.fillField('//*[@name="repeatedPassword"]', registeredPassword);
});

When('I submit the registration', () => {
  I.click('//*[@value="Register"]');
});


When('I verify user is created successfully', () => {
  I.see('Your account was created successfully. You are now logged in.');
});


When('I enter the registered username and password', () => {
  I.fillField('//*[@name="username"]', registeredUsername);
  I.fillField('//*[@name="password"]', registeredPassword);
});

When('I click the login button', () => {
  I.click('//*[@value="Log In"]');
  I.wait(3);
});

Then('I should see the dashboard page and grab all the amounts post login page', async () => {
  I.see('Accounts Overview');
  const balance = await I.grabTextFrom('//table[@id="accountTable"]/tbody/tr[1]/td[2]');
  const available_amount = await I.grabTextFrom('//table[@id="accountTable"]/tbody/tr[1]/td[3]');
  const total_amount = await I.grabTextFrom('//table[@id="accountTable"]/tbody/tr[2]/td[2]');
  console.log('Account Balance:', balance);
  console.log('Available Amount:', available_amount);
  console.log('Total:', total_amount);
});

When('I logout and navigate to login page to login with registered user', () => {
  I.click('Log Out');
  I.amOnPage('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
});
