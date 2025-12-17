module Types
  class RelationshipInput < BaseInputObject
    # the name is usually inferred by class name but can be overwritten
    graphql_name 'RELATIONSHIP_INPUT'

    argument :follower_id, ID, required: true
    argument :followee_id, ID, required: true
  end
end
