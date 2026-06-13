
import { expect } from '@playwright/test';

export class Bookingconfirmation{



constructor(page){
          this.page=page

          this.confirmationpagevalidation=page.locator('//td[text()="Booking Confirmation "]')
            this.orderno=page.locator('//input[@id="order_no"]')
            this.logout=page.locator('//input[@id="logout"]')
            this.logoutverification=page.locator('//td[text()="You have successfully logged out. "]')
    }



async Confirmationpagevalidation(confirmationscreen){
    
const value1=await this.confirmationpagevalidation.textContent()

    console.log('We are on the Booking Confirmation page');

    if(value1==confirmationscreen){
        console.log('we are reach the booking confirmation screen');
    }else{
        console.log('validation failed-----');
        
    }
}

    async OrderNo(){
        const ordernumber =await this.orderno.inputValue()
        return ordernumber
        console.log("OrderNumber : ", ordernumber);
        expect(ordernumber.length).toBe(10);
        
    }

    async Logout(){

        await expect(this.logout).toBeVisible();
        await this.logout.click();
        console.log('Logout Successfully...........................');
    
    }


async Logoutverification(){
    const value2=await this.logoutverification.textContent()
    console.log("logout verifcation text :", value2);
    await expect(value2).toContain('You have successfully logged out. ')
    
}


}