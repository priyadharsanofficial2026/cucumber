

import { Before,After,setDefaultTimeout} from "@cucumber/cucumber";
import {Loginpage} from '../page/Loginpage.js';
import{SearchHotel}from '../page/SearchHotel.js';
import {selecthotel} from '../page/selecthotel.js';
import { BookHotel } from '../page/BookHotel.js';
import { Bookingconfirmation } from "../page/Bookingconfirmation.js";

setDefaultTimeout(60000)

Before(async function() {
    await this.openBrowser()
    this.login=new Loginpage(this.page)
    this.search=new SearchHotel(this.page)
    this.select=new selecthotel(this.page)
    this.bookhotel=new BookHotel(this.page)
    this.bookingconfirmation=new Bookingconfirmation(this.page)

})

After(async function() {
    await this.closeBrowser()
})

