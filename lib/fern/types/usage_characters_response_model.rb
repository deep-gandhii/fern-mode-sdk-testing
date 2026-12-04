# frozen_string_literal: true

module Fern
  module Types
    class UsageCharactersResponseModel < ::Fern::Internal::Types::Model
      # The time axis with unix timestamps for each day.
      field :time, -> { ::Fern::Internal::Types::Array[Integer] }, optional: false, nullable: false
      # The usage of each breakdown type along the time axis.
      field :usage, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Internal::Types::Array[Float]] }, optional: false, nullable: false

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
