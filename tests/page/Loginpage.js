import { expect } from "@playwright/test";

export class Loginpage {
    constructor(page) {
        this.page=page;
        this.username=page.locator('//input[@id="username"]')
        this.password=page.locator('//input[@id="password"]')
        this.button=page.locator('//input[@id="login"]')
        this.verifysearchhotel=page.locator('//td[text()="Search Hotel "]')
    }


    async VistUrl(){
        await this.page.goto('https://adactinhotelapp.com/')
    }
    async enterUserName(Username){
        await this.username.fill(Username)
    }
    async enterPassword(password){
        await this.password.fill(password)
    }
    async clickBtn(){
        await this.button.click()
    }


    async searchhoteltext(){
const text=await this.verifysearchhotel.textContent()
expect(text.trim()).toContain("Search Hotel");
    }
}