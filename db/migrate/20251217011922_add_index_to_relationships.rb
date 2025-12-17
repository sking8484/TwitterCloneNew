class AddIndexToRelationships < ActiveRecord::Migration[7.2]
  def change
    add_index :relationships, [:follower_id, :followee_id], unique: true
  end
end
