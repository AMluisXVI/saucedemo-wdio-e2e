# UC-2: login guiado por datos.
# El Scenario Outline es una plantilla; la tabla Examples es el data provider:
# Cucumber crea una prueba por cada fila, rellenando los huecos <así>.
Feature: Login
  As a SauceDemo customer
  I want to log in with my credentials
  So that I can access the store, unless my account is locked

  Scenario Outline: Login as "<username>"
    Given I am on the login page
    When I log in as "<username>" with password "<password>"
    # <result> termina la frase: cada fila usa su propio step (succeed / fail with "...").
    Then the login should <result>

    Examples:
      | username        | password     | result                                                          |
      | standard_user   | secret_sauce | succeed                                                         |
      | locked_out_user | secret_sauce | fail with "Epic sadface: Sorry, this user has been locked out." |
