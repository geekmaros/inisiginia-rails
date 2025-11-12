class AddRoleOrganizationToUsers < ActiveRecord::Migration[8.0]
  def change
    add_column :users, :role, :string
    add_reference :users, :organization, foreign_key: true, null: true
  end
end
