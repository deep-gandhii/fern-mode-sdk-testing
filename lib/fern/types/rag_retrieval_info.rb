# frozen_string_literal: true

module Fern
  module Types
    class RagRetrievalInfo < ::Fern::Internal::Types::Model
      field :chunks, -> { ::Fern::Internal::Types::Array[::Fern::Types::RagChunkMetadata] }, optional: false, nullable: false
      field :embedding_model, -> { ::Fern::Types::EmbeddingModelEnum }, optional: false, nullable: false
      field :retrieval_query, -> { String }, optional: false, nullable: false
      field :rag_latency_secs, -> { Float }, optional: false, nullable: false
      field :used_chunk_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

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
