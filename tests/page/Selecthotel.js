
export class selecthotel{
constructor(page) {
    this.page=page    
    this.selecthotelpagevalidation=page.locator('//td[text()="Select Hotel "]')
    this.selecthotel=page.locator('//input[@id="radiobutton_0"]')
    this.continue=page.locator('//input[@id="continue"]')
    }

async Selecthotelvalidation(selecthotelpagevalue){
    const value=await this.selecthotelpagevalidation.textContent()
    console.log("select page validation :", value);
    if(value===selecthotelpagevalue){
        console.log("We reach select hotel page-----HOTEL PAGE");
    }else{
        console.log('select hotel validation failed-----HOTEL PAGE FAILED');
        
    }
    
}


    async selectradiobtn(){
        await this.selecthotel.click()
    }
    
    async ContinueBtn(){
        await this.continue.click()
    }


}