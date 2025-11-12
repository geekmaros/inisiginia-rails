class CreateCardCustomizations < ActiveRecord::Migration[8.0]
  def change
    create_table :card_customizations do |t|
      t.string :color_palette
      t.boolean :show_qr
      t.string :template_style
      t.references :card, null: false, foreign_key: true

      t.timestamps
    end
  end
end
