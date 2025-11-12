json.extract! card, :id, :name, :prefix, :suffix, :accreditation, :title, :department, :company, :bio, :accent_color, :user_id, :created_at, :updated_at
json.url card_url(card, format: :json)
