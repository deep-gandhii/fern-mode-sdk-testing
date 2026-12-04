# frozen_string_literal: true

module Fern
  module Types
    class RegisterMediaResponse < ::Fern::Internal::Types::Model
      field :media_id, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(media_id, 'media_id', pattern: /^prodmedia_[a-z0-9]{26}$/)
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
