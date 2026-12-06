# UC-1: compra completa. El producto está parametrizado en la tabla Examples:
# hay una compra por cada fila.
Feature: Checkout
  As a logged-in SauceDemo customer
  I want to buy a product
  So that I receive my order

  # Background: se ejecuta antes de cada escenario. Reutiliza los steps del login.
  Background:
    Given I am on the login page
    And I log in as "standard_user" with password "secret_sauce"

  Scenario Outline: Buy "<product>"
    When I add "<product>" to the cart
    And I open the cart
    Then the cart should contain "<product>"
    When I proceed to checkout
    And I fill in the checkout information with "John", "Doe" and "12345"
    Then the order summary should contain "<product>"
    When I finish the checkout
    Then I should see the message "Thank you for your order!"

    Examples:
      | product               |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
