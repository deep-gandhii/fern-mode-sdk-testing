# frozen_string_literal: true

module Fern
  module Types
    class AgentBranchResponse < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :name, -> { String }, optional: false, nullable: false
      field :agent_id, -> { String }, optional: false, nullable: false
      field :description, -> { String }, optional: false, nullable: false
      field :created_at, -> { Integer }, optional: false, nullable: false
      field :last_committed_at, -> { Integer }, optional: false, nullable: false
      field :is_archived, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :protection_status, -> { ::Fern::Types::BranchProtectionStatus }, optional: true, nullable: false
      field :auto_rebase, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # Set while the branch is kept in sync with another branch: automatically (`auto_rebase`), or with a chosen branch other than main. Null otherwise.
      field :sync_status, -> { ::Fern::Types::BranchSyncStatus }, optional: true, nullable: false
      # Access information for the branch
      field :access_info, -> { ::Fern::Types::ResourceAccessInfo }, optional: true, nullable: false
      # Percentage of traffic live on the branch
      field :current_live_percentage, -> { Float }, optional: true, nullable: false
      # Parent branch of the branch
      field :parent_branch, -> { ::Fern::Types::AgentBranchBasicInfo }, optional: true, nullable: true
      # Most recent versions on the branch
      field :most_recent_versions, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentVersionMetadata] }, optional: true, nullable: false

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
