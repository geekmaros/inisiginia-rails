class CreateCards < ActiveRecord::Migration[8.0]
  def change
    create_table :cards do |t|
      t.string :name
      t.string :prefix
      t.string :suffix
      t.string :accreditation
      t.string :title
      t.string :department
      t.string :company
      t.string :bio
      t.string :accent_color
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
