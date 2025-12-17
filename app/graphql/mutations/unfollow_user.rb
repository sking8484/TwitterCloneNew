module Mutations
  class UnfollowUser < BaseMutation
    null true

    argument :relationship, Types::RelationshipInput, required: false

    field :success, String, null: true
    def resolve(relationship: nil)
      puts relationship
      return unless relationship

      Relationship.where(follower_id: relationship[:follower_id], followee_id: relationship[:followee_id]).delete_all
      {success: "true"}
    end
  end
end
