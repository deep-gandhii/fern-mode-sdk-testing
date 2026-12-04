# frozen_string_literal: true

module Fern
  module Types
    class AllowlistItem < ::Fern::Internal::Types::Model
      # The hostname of the allowed origin
      field :hostname, -> { String }, optional: false, nullable: false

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
