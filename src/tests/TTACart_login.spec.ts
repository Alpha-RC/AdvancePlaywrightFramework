import { test, expect } from "@playwright/test";
import { LoginPage } from "@pages/TTACart-LoginPage";
import { createLogger } from "@utils/Logger";

const log = createLogger('login.spec.ts');

test.describe("TTACart - Login", ()=>{
    
    let loginPage: LoginPage;

    test.beforeEach(async ({page}) => {

        loginPage = new LoginPage(page);
        
        await test.step('Open the TTACart login page', async () => {
            log.info('Opening the TTACart login page');
            await loginPage.open();
        });
    
    });

    test("Login with valid credentials @p0" , async ()=>{
        
        await test.step("Login as standard_user", async () => {
           log.info("Logging as standard_user");
           await loginPage.loginAs('standard_user', 'tta_secret'); 
        });

        await test.step("Verify login form is no longer shown", async () => {
            log.info("Asserting login form is hidden after login");
            await loginPage.waitForLoginButtonHidden();
        });

    });



});