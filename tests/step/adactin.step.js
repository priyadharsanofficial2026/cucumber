import { Given,When,Then } from "@cucumber/cucumber";
import { Loginpage } from "../page/Loginpage.js";
import{SearchHotel}from '../page/SearchHotel.js';
import {selecthotel} from '../page/selecthotel.js';
import { BookHotel } from '../page/BookHotel.js';
import { Bookingconfirmation } from "../page/Bookingconfirmation.js";


Given('the user navigates to the application URL', async function () {
    this.login=new Loginpage(this.page)
  await this.login.VistUrl()
});

When('the user enters a valid {string} field', async function (uname) {
  await this.login.enterUserName(uname)
});

When('the user enters a valid password {string} field',async function (upass) {
  await this.login.enterPassword(upass)
});

When('the user clicks the Login button',async function () {
 await this.login.clickBtn()
});

Then('the user should be redirected to the search hotel page',async function () {
  await this.login.searchhoteltext()
});

// searchhotel

When('User selects {string} as location field',async function (location) {
  this.search=new SearchHotel(this.page)
   await this.search.DD_location(location)
});

When('User selects "{string}" as hotel field',async function (hotel) {
  await  this.search.DD_hotel(hotel)
});
When('User selects {string} aa hoteltype',async function (hoteltype) {
  await  this.search.DD_hoteltype(hoteltype)
});

When('User selects {string} number of room field',async function (noofroom) {
  await  this.search.DD_numberofroom(noofroom)
});

When('User selects {string} as adult field',async function (adult) {
   await  this.search.DD_adult(adult)
});

When('User selects {string} as childern field',async function (children) {
   await  this.search.DD_childern(children)
});

When('User clicks on Search button',async function () {
  await  this.search.searchBtn()
});

//Select hotel

Then('Hotel search results should be displayed then validating "{string}"',async function (selectpageverification) {
   this.select=new selecthotel(this.page)
 await this.select.Selecthotelvalidation(selectpageverification)
});
When('User selects the first hotel from the search results',async function () {
  await this.select.selectradiobtn()
});

When('User clicks on Continue button',async function () {
  await this.select.ContinueBtn()
});


// book hotel page

Then('User should be navigated to the booking page',async function () {
  this.bookhotel=new BookHotel(this.page)
  await this.bookhotel.Bookhotelpagverification()
});

When('User enters first name {string}',async function (fname) {
  await this.bookhotel.FristName(fname)
});

When('User enters last name {string}',async function (lname) {
  await this.bookhotel.LastName(lname)
});

When('User enters billing {string}',async function (address) {
  await  this.bookhotel.BillingAddress(address)
});

When('User enters credit {string}',async function (creditno) {
  await this.bookhotel.CreditCardNo(creditno)
});

When('User selects credit {string}',async function (credittype) {
  await this.bookhotel.CreditCardType(credittype)
});

When('User selects expiry month {string}',async function (month) {
  await  this.bookhotel.ExpirydateMonth(month)
});

When('User selects expiry year {string}',async function (year) {
  await this.bookhotel.Expirydateyear(year)
});

When('User enters {string} number',async function (cvv) {
  await this.bookhotel.CvvNumber(cvv)
});

When('User clicks on Book Now button',async function () {
 await this.bookhotel.BookNow()
});


// Booking Confirmation


Then('Booking confirmation message should be displayed "{string}"',async function (string) {
  this.bookingconfirmation=new Bookingconfirmation(this.page)
  await this.bookingconfirmation.Confirmationpagevalidation(string)
});


Then('Order number should be generated successfully and print',async function () {
  const value =await this.bookingconfirmation.OrderNo()
  console.log(value,"return-------------------");
  
});

When('User clicks on logout button',async function () {
  await this.bookingconfirmation.Logout()
});

Then('User should be logged out successfully and verify',async function () {
  await this.bookingconfirmation.Logoutverification()
});