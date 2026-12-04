# frozen_string_literal: true

module Fern
  module Agents
    module KnowledgeBase
      module Document
        module Types
          class RagIndexRequestModel < ::Fern::Internal::Types::Model
            # The id of a document from the knowledge base. This is returned on document addition.
            field :documentation_id, -> { String }, optional: false, nullable: false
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
    end
  end
end
