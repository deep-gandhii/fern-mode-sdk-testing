# frozen_string_literal: true

module Fern
  module Types
    class UserMessageInputItem < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::UserMessageInputItemType }, optional: false, nullable: false
      # The parts of the message: at most one text part and up to 5 file parts.
      field :content, -> { ::Fern::Internal::Types::Array[::Fern::Types::UserMessageInputItemContentItem] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_array!(content, 'content', min_items: 1, max_items: 6)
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
