module Mutations
  class FollowUser < BaseMutation
    puts "WHAT"
    null true

    argument :relationship, Types::RelationshipInput, required: false

    type Types::RelationshipType

    def resolve(relationship: nil)
      puts "WHAT"
      puts relationship
      return unless relationship

      Relationship.create!(follower_id: relationship[:follower_id], followee_id: relationship[:followee_id])
    end
  end
end
