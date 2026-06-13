// import { expect } from '@playwright/test';

export class BookHotel{

    constructor(page){
          this.page=page
          this.bookhotelpageverification= page.locator('//td[text()="Book A Hotel "]')
            this.firstname=page.locator('//input[@id="first_name"]')
            this.lastname=page.locator('//input[@id="last_name"]')
            this.billingaddress=page.locator('//textarea[@id="address"]')
            this.creditcardno=page.locator('//input[@id="cc_num"]')
            this.credittype=page.locator('//select[@id="cc_type"]')
            this.expirymonth=page.locator('//select[@id="cc_exp_month"]')
            this.expirydate=page.locator('//select[@id="cc_exp_year"]')
            this.cvv=page.locator('//input[@id="cc_cvv"]')
            this.booknow=page.locator('//input[@id="book_now"]')

    }
  

    async Bookhotelpagverification(){
        const value3 =await this.bookhotelpageverification.textContent()
        console.log("book hotel page verification :",value3);
       //  await expect(this.bookhotelpageverification).toHaveText('Book A Hotel ')
    console.log('We are on the Book hotel page');


    }

    async FristName(fname){
        await this.firstname.fill(fname)
    }
    async LastName(lname){
        await this.lastname.fill(lname)
    }
    async BillingAddress(address){
        await this.billingaddress.fill(address)
    }
    async CreditCardNo(cardno){
        await this.creditcardno.fill(cardno)
    }
    async CreditCardType(cardtype){
        await this.credittype.selectOption({label:cardtype})
    }
    async ExpirydateMonth(month){
        await this.expirymonth.selectOption({value :month})
    }
    async Expirydateyear(year){
        await this.expirydate.selectOption({value : year})
    }
    async CvvNumber(cvv){
        await this.cvv.fill(cvv)
    }
    async BookNow(){
        await this.booknow.click()
    }


}
