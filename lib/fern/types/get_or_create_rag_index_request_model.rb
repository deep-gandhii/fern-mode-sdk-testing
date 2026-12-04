# frozen_string_literal: true

module Fern
  module Types
    class GetOrCreateRagIndexRequestModel < ::Fern::Internal::Types::Model
      # ID of the knowledgebase document for which to retrieve the index
      field :document_id, -> { String }, optional: false, nullable: false
      # Whether to create the RAG index if it does not exist
      field :create_if_missing, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :model, -> { ::Fern::Types::EmbeddingModelEnum }, optional: false, nullable: false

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
