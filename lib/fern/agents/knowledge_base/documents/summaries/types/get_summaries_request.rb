# frozen_string_literal: true

module Fern
  module Agents
    module KnowledgeBase
      module Documents
        module Summaries
          module Types
            class GetSummariesRequest < ::Fern::Internal::Types::Model
              # The ids of knowledge base documents.
              field :document_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
            end
          end
        end
      end
    end
  end
end
