require "application_system_test_case"

class CardsTest < ApplicationSystemTestCase
  setup do
    @card = cards(:one)
  end

  test "visiting the index" do
    visit cards_url
    assert_selector "h1", text: "Cards"
  end

  test "should create card" do
    visit cards_url
    click_on "New card"

    fill_in "Accent color", with: @card.accent_color
    fill_in "Accreditation", with: @card.accreditation
    fill_in "Bio", with: @card.bio
    fill_in "Company", with: @card.company
    fill_in "Department", with: @card.department
    fill_in "Name", with: @card.name
    fill_in "Prefix", with: @card.prefix
    fill_in "Suffix", with: @card.suffix
    fill_in "Title", with: @card.title
    fill_in "User", with: @card.user_id
    click_on "Create Card"

    assert_text "Card was successfully created"
    click_on "Back"
  end

  test "should update Card" do
    visit card_url(@card)
    click_on "Edit this card", match: :first

    fill_in "Accent color", with: @card.accent_color
    fill_in "Accreditation", with: @card.accreditation
    fill_in "Bio", with: @card.bio
    fill_in "Company", with: @card.company
    fill_in "Department", with: @card.department
    fill_in "Name", with: @card.name
    fill_in "Prefix", with: @card.prefix
    fill_in "Suffix", with: @card.suffix
    fill_in "Title", with: @card.title
    fill_in "User", with: @card.user_id
    click_on "Update Card"

    assert_text "Card was successfully updated"
    click_on "Back"
  end

  test "should destroy Card" do
    visit card_url(@card)
    accept_confirm { click_on "Destroy this card", match: :first }

    assert_text "Card was successfully destroyed"
  end
end
