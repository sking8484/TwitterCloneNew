class User < ApplicationRecord
  has_secure_password

  has_many :tweets
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
  has_many :followers, foreign_key: "followee_id", class_name: "Relationship"
  has_many :followings, foreign_key: "follower_id", class_name: "Relationship"
end
