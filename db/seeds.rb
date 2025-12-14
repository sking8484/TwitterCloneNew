# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
user = User.find(1)
user2 = User.find(2)
puts user.id

9.times do |i|
  Tweet.create!(
    title: "Test tweet #{i}",
    body: "A test tweet",
    user: user
  )
end

Relationship.create!(
  follower_id:user.id,
  followee_id:user2.id
)

Relationship.create!(
  follower_id: user2.id,
  followee_id: user.id
)
