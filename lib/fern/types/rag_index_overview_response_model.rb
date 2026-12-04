# frozen_string_literal: true

module Fern
  module Types
    class RagIndexOverviewResponseModel < ::Fern::Internal::Types::Model
      field :total_used_bytes, -> { Integer }, optional: false, nullable: false
      field :total_max_bytes, -> { Integer }, optional: false, nullable: false
      field :models, -> { ::Fern::Internal::Types::Array[::Fern::Types::RagIndexOverviewEmbeddingModelResponseModel] }, optional: false, nullable: false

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
