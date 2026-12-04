# frozen_string_literal: true

module Fern
  module Agents
    module KnowledgeBase
      module Document
        module Types
          module UpdateFileDocumentResponse
            extend ::Fern::Internal::Types::Union

            discriminant :type
            member -> { ::Fern::Types::GetKnowledgeBaseURLResponseModel }, key: 'url'
            member -> { ::Fern::Types::GetKnowledgeBaseFileResponseModel }, key: 'file'
            member -> { ::Fern::Types::GetKnowledgeBaseTextResponseModel }, key: 'text'
            member -> { ::Fern::Types::GetKnowledgeBaseFolderResponseModel }, key: 'folder'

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
