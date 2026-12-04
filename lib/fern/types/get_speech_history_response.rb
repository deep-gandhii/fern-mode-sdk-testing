# frozen_string_literal: true

module Fern
  module Types
    class GetSpeechHistoryResponse < ::Fern::Internal::Types::Model
      # A list of speech history items.
      field :history, -> { ::Fern::Internal::Types::Array[::Fern::Types::SpeechHistoryItemResponse] }, optional: false, nullable: false
      # The ID of the last history item.
      field :last_history_item_id, -> { String }, optional: true, nullable: true
      # Whether there are more history items to fetch.
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # The timestamp of the last history item.
      field :scanned_until, -> { Integer }, optional: true, nullable: true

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
