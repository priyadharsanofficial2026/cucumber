
import {chromium} from '@playwright/test'
import { context, setWorldConstructor } from '@cucumber/cucumber'

class Execution{
    constructor(){
        this.browser=null;
        this.context=null;
        this.page=null;
    }

      async openBrowser(){
           this.browser= await chromium.launch({headless:false})
           this.context=await this.browser.newContext()
            this.page=await this.context.newPage()

      }  

      async closeBrowser(){
        await this.browser.close()
      }

}
setWorldConstructor(Execution)