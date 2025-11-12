class CardCustomization < ApplicationRecord
  belongs_to :card

  has_one_attached :profile_photo
  has_one_attached :logo

  enum :template_style, {
    classic: "classic",
    modern: "modern",
    minimal: "minimal"
  }, default: "classic"
end
