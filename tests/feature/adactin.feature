Feature: validate the adactin hotel booking appliation

Scenario Outline: Successful login with valid credentials 
    Given the user navigates to the application URL
    When the user enters a valid "<username>" field
    And the user enters a valid password "<password>" field
    And the user clicks the Login button
    Then the user should be redirected to the search hotel page

    Examples: 
      | username     | password |
      | priyadharsan | 123456   |

    

Scenario Outline: After login search hotel page
    Given the user navigates to the application URL
    When the user enters a valid "<username>" field
    And the user enters a valid password "<password>" field 
    And the user clicks the Login button
    Then the user should be redirected to the search hotel page

    When User selects "<location>" as location field
    And User selects "<hotel>" as hotel field
    And User selects "<roomtype>" aa hoteltype
    And User selects "<number of rooms>" number of room field
    And User selects "<adults per room>" as adult field
    And User selects "<children per room>" as childern field
    And User clicks on Search button 

    
    Examples:
        | username     | password | location | hotel | roomtype | number of rooms | adults per room | children per room |
        | priyadharsan | 123456   | Sydney   | "1"    | Deluxe   | 2               | 2 - Two         | 2                 |
   

 

Scenario Outline:: Successful reached select hotel page
    Given the user navigates to the application URL
    When the user enters a valid "<username>" field
    And the user enters a valid password "<password>" field  
    And the user clicks the Login button
    Then the user should be redirected to the search hotel page

   When User selects "<location>" as location field
    And User selects "<hotel>" as hotel field
    And User selects "<roomtype>" aa hoteltype
    And User selects "<number of rooms>" number of room field
    And User selects "<adults per room>" as adult field
    And User selects "<children per room>" as childern field
    And User clicks on Search button

    Then Hotel search results should be displayed then validating "<searchhotelpagevalidation>"
    When User selects the first hotel from the search results
    And User clicks on Continue button
    Then User should be navigated to the booking page

Examples:
        | username     | password | location | hotel | roomtype | number of rooms | adults per room | children per room |searchhotelpagevalidation|
        | priyadharsan | 123456   | Sydney   | "1"    | Deluxe   | 2               | 2 - Two         | 2                 |"Select Hotel "         |



Scenario: Successful login Book hotel page
    Given the user navigates to the application URL
    When the user enters a valid "<username>" field
    And the user enters a valid password "<password>" field  
    And the user clicks the Login button
    Then the user should be redirected to the search hotel page

    When User selects "<location>" as location field
    And User selects "<hotel>" as hotel field
    And User selects "<roomtype>" aa hoteltype
    And User selects "<number of rooms>" number of room field
    And User selects "<adults per room>" as adult field
    And User selects "<children per room>" as childern field
    And User clicks on Search button 

    Then Hotel search results should be displayed then validating "<searchhotelpagevalidation>"
    When User selects the first hotel from the search results
    And User clicks on Continue button
    Then User should be navigated to the booking page

    When User enters first name "<first name>" 
    And User enters last name "<last name>" 
    And User enters billing "<address>"
    And User enters credit "<card number>" 
    And User selects credit "<card type>" 
    And User selects expiry month "<month>" 
    And User selects expiry year "<year>" 
    And User enters "<CVV>" number 
    And User clicks on Book Now button

Examples:
        | username     | password | location | hotel | roomtype | number of rooms | adults per room | children per room |searchhotelpagevalidation|first name|last name|address |card number     |card type|month |year  |CVV  |
        | priyadharsan | 123456   | Sydney   | "1"    | Deluxe   | 2               | 2 - Two         | 2                 |"Select Hotel "         |Ajith     |R        |nagar   |1111111111111111| VISA    |3     |2026  | 123 |



Scenario Outline: Booking Confirmation page
    Given the user navigates to the application URL
    When the user enters a valid "<username>" field
    And the user enters a valid password "<password>" field  
    And the user clicks the Login button
    Then the user should be redirected to the search hotel page

    When User selects "<location>" as location field
    And User selects "<hotel>" as hotel field
    And User selects "<roomtype>" aa hoteltype
    And User selects "<number of rooms>" number of room field
    And User selects "<adults per room>" as adult field
    And User selects "<children per room>" as childern field
    And User clicks on Search button 

    Then Hotel search results should be displayed then validating "<searchhotelpagevalidation>"
    When User selects the first hotel from the search results
    And User clicks on Continue button
    Then User should be navigated to the booking page

    When User enters first name "<first name>" 
    And User enters last name "<last name>" 
    And User enters billing "<address>"
    And User enters credit "<card number>" 
    And User selects credit "<card type>" 
    And User selects expiry month "<month>" 
    And User selects expiry year "<year>" 
    And User enters "<CVV>" number 
    And User clicks on Book Now button

    Then Booking confirmation message should be displayed "<bookingtext>"
    And Order number should be generated successfully and print
    When User clicks on logout button
    Then User should be logged out successfully and verify

    Examples:
        | username     | password | location | hotel | roomtype | number of rooms | adults per room | children per room |searchhotelpagevalidation|first name|last name|address |card number     |card type|month |year  |CVV  |bookingtext            |
        | priyadharsan | 123456   | Sydney   | "1"    | Deluxe   | 2               | 2 - Two         | 2                 |"Select Hotel "         |Ajith     |R        |nagar   |1111111111111111| VISA    |3     |2026  | 123 | "Booking Confirmation " |