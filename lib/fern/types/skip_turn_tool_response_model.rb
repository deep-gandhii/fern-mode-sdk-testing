# frozen_string_literal: true

module Fern
  module Types
    class SkipTurnToolResponseModel < ::Fern::Internal::Types::Model
      field :result_type, -> { ::Fern::Types::SkipTurnToolResponseModelResultType }, optional: true, nullable: false
      field :status, -> { ::Fern::Types::SkipTurnToolResponseModelStatus }, optional: true, nullable: false
      field :reason, -> { String }, optional: true, nullable: true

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
