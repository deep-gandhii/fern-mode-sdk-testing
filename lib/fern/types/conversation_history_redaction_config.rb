# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryRedactionConfig < ::Fern::Internal::Types::Model
      # Whether conversation history redaction is enabled
      field :enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The entities to redact from the conversation transcript, audio and analysis. Use top-level types like 'name', 'email_address', or dot notation for specific subtypes like 'name.full_name'.
      field :entities, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConfigEntityType] }, optional: true, nullable: false
      # Data collection item IDs whose extracted values are not redacted. Their rationales are still redacted.
      field :excluded_data_collection_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(excluded_data_collection_ids, 'excluded_data_collection_ids', max_items: 50)
      end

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
