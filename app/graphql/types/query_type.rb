# frozen_string_literal: true

module Types
  class QueryType < Types::BaseObject
    field :node, Types::NodeType, null: true, description: "Fetches an object given its ID." do
      argument :id, ID, required: true, description: "ID of the object."
    end

    def node(id:)
      context.schema.object_from_id(id, context)
    end

    field :nodes, [Types::NodeType, null: true], null: true, description: "Fetches a list of objects given a list of IDs." do
      argument :ids, [ID], required: true, description: "IDs of the objects."
    end

    def nodes(ids:)
      ids.map { |id| context.schema.object_from_id(id, context) }
    end

    # Add root-level fields here.
    # They will be entry points for queries on your schema.

    field :feed, [Types::TweetType], null: false, description: "Return most recent tweets"

    field :user, Types::UserType, null: false, description: "Return user type" do
      argument :id, ID
    end

    field :relationships, [Types::RelationshipType], null: true, description: "Relationships" do
      argument :follower_id, ID, required: false
      argument :followee_id, ID, required: false
    end

    def feed
      user = context[:user]
      return unless user
      Tweet.order(created_at: :desc).limit(20)
    end

    def user(id:)
      user = context[:user]
      return unless user

      User.find(id)
    end

    def relationships(follower_id: nil, followee_id: nil)
      @relationship = Relationship
      if (follower_id)
        @relationship.where(follower_id: follower_id)
      end

      if (followee_id)
        @relationship.where(followee_id: followee_id)
      end

      @relationship.all
    end
  end
end
