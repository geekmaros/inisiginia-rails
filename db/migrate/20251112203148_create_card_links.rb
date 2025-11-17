class CreateCardLinks < ActiveRecord::Migration[8.0]
  def change
    create_table :card_links do |t|
      t.string :label
      t.string :url
      t.string :icon_name
      t.references :card, null: false, foreign_key: true

      t.timestamps
    end
  end
end
