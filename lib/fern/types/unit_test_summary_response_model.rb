# frozen_string_literal: true

module Fern
  module Types
    class UnitTestSummaryResponseModel < ::Fern::Internal::Types::Model
      # The ID of the test
      field :id, -> { String }, optional: false, nullable: false
      # Name of the test
      field :name, -> { String }, optional: false, nullable: false
      # The access information of the test
      field :access_info, -> { ::Fern::Types::ResourceAccessInfo }, optional: true, nullable: false
      # Creation time of the test in unix seconds
      field :created_at_unix_secs, -> { Integer }, optional: false, nullable: false
      # Last update time of the test in unix seconds
      field :last_updated_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::TestType }, optional: false, nullable: false
      field :entity_type, -> { ::Fern::Types::AgentTestEntityType }, optional: true, nullable: false
      # The ID of the parent folder
      field :folder_parent_id, -> { String }, optional: true, nullable: true
      # The folder path segments from root to this entity
      field :folder_path, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentTestFolderPathSegmentResponseModel] }, optional: true, nullable: false
      # Number of direct children (tests and subfolders) for folders only
      field :children_count, -> { Integer }, optional: true, nullable: true
      # Channel the test simulates the conversation as. Null for folders or default behavior.
      field :conversation_initiation_source, -> { ::Fern::Types::ConversationInitiationSource }, optional: true, nullable: false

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
