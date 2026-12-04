# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryTranscriptToolCallCommonModelOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ToolType }, optional: true, nullable: false
      field :request_id, -> { String }, optional: false, nullable: false
      field :tool_name, -> { String }, optional: false, nullable: false
      # ID of the called tool. Not set for tools without an ID, such as system tools.
      field :tool_id, -> { String }, optional: true, nullable: true
      field :params_as_json, -> { String }, optional: false, nullable: false
      field :tool_has_been_called, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :tool_details, -> { ::Fern::Types::ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails }, optional: true, nullable: true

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
