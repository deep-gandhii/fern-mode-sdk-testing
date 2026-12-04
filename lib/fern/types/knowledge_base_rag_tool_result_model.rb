# frozen_string_literal: true

module Fern
  module Types
    class KnowledgeBaseRagToolResultModel < ::Fern::Internal::Types::Model
      field :result_type, -> { ::Fern::Types::KnowledgeBaseRagToolResultModelResultType }, optional: true, nullable: false
      field :status, -> { ::Fern::Types::KnowledgeBaseRagToolStatus }, optional: true, nullable: false
      # Number of relevant chunks retrieved
      field :chunk_count, -> { Integer }, optional: true, nullable: false
      # Human-readable status for the LLM about the search results
      field :message, -> { String }, optional: true, nullable: false
      # Retrieved chunks; populated only in the rag-result-in-tool-result mode
      field :chunks, -> { ::Fern::Internal::Types::Array[::Fern::Types::KnowledgeBaseRagChunkModel] }, optional: true, nullable: false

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
