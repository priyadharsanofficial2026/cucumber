

export class SearchHotel {
    constructor(page) {
    this.page=page    
    this.location=page.locator('//select[@id="location"]')
    this.hotel=page.locator('//select[@id="hotels"]')
    this.hoteltype=page.locator('//select[@id="room_type"]')
    this.numberofroom=page.locator('//select[@id="room_nos"]')
    this.adult=page.locator('//select[@id="adult_room"]')
    this.childern=page.locator('//select[@id="child_room"]')
    this.searchclk=page.locator('//input[@id="Submit"]')



    }

    async  DD_location(location){
        await this.location.selectOption({label:location})
    }

    async DD_hotel(hotel){
        await this.hotel.selectOption({index: Number(hotel)})
    }

    async DD_hoteltype(hoteltype){
        await this.hoteltype.selectOption({value: hoteltype})
    }
    async DD_numberofroom(noofroom){
        await this.numberofroom.selectOption({value: noofroom})
    }
    async DD_adult(adult){
        await this.adult.selectOption({label:adult})
    }
    async DD_childern(children){    
        await this.childern.selectOption({index:Number(children)})
    }
    async searchBtn(){
        await this.searchclk.click()
    }




}