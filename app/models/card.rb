class Card < ApplicationRecord
  belongs_to :user
  validates :name, presence: true

  has_many :card_links, dependent: :destroy
  has_one :card_customization, dependent: :destroy

  accepts_nested_attributes_for :card_customization
  accepts_nested_attributes_for :card_links, allow_destroy: true
end
