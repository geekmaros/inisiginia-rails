class User < ApplicationRecord
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable, :confirmable

  enum :role, { individual: "individual", member: "member", admin: "admin" }, default: "individual"

  belongs_to :organization, optional: true

  attr_accessor :registering_as_admin, :organization_name

  before_validation :assign_admin_role_and_organization, if: :registering_as_admin?

  validates :organization_name, presence: true, if: :registering_as_admin?

  has_many :cards, dependent: :destroy

  private

  def registering_as_admin?
    ActiveModel::Type::Boolean.new.cast(registering_as_admin)
  end

  def assign_admin_role_and_organization
    return if organization_name.blank?
    existing_org = Organization.find_by(name: organization_name.strip)

    if existing_org.present?
      errors.add(:organization_name, "has already been taken. Please choose a different name or contact your organization admin.")
      throw(:abort)
    else
    org = Organization.create!(name: organization_name.strip)
    self.organization = org
    self.role = :admin
    end
  end

  # before_create :skip_confirmation_in_dev
  #
  # private
  #
  # def skip_confirmation_in_dev
  #   skip_confirmation! if Rails.env.development?
  # end
end
