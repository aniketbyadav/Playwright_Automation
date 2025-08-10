exports.LoginPage =

    class LoginPage {

        constructor(page) {

            this.page = page;
            this.loginLink = page.locator("//li[@id='hh-mfe-header-account']")
            this.consentAccept=page.locator("//button[@class='Button']")
            this.emailAddress_textbox = page.locator("//input[@id='email_address']")
            this.password_textbox = page.locator("//input[@id='password']")
            this.logIn_button = page.locator("//button[@class='Button ButtonHalfBlock']")

        }
        

        async gotoLoginPage() {

            await this.page.goto('https://www.homehardware.ca/');

            await this.loginLink.click()
            await this.consentAccept.click()
        }

        async login(emailAddress, password) {
            await this.emailAddress_textbox.fill(emailAddress)
            await this.password_textbox.fill(password)
            await this.logIn_button.click()
        }

    }