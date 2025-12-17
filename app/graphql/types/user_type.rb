# frozen_string_literal: true

module Types
  class UserType < Types::BaseObject
    field :id, ID, null: false
    field :name, String, null: false
    field :email, String, null: false
    field :relationships, [Types::RelationshipType], null: false do
      argument :follower_id, ID, required: false
      argument :followee_id, ID, required: false
    end

    def relationships(follower_id: nil, followee_id: nil)
      @relationship = Relationship
      if (follower_id)
        puts follower_id
        @relationship = @relationship.where(follower_id: follower_id)
      end

      if (followee_id)
        puts "WHY HERE"
        @relationship =  @relationship.where(followee_id: followee_id)
      end

      @relationship.all
    end
  end
end
