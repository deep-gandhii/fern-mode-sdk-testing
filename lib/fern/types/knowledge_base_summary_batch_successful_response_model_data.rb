# frozen_string_literal: true

module Fern
  module Types
    module KnowledgeBaseSummaryBatchSuccessfulResponseModelData
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::GetKnowledgeBaseSummaryFileResponseModel }, key: 'file'
      member -> { ::Fern::Types::GetKnowledgeBaseSummaryFolderResponseModel }, key: 'folder'
      member -> { ::Fern::Types::GetKnowledgeBaseSummaryTextResponseModel }, key: 'text'
      member -> { ::Fern::Types::GetKnowledgeBaseSummaryURLResponseModel }, key: 'url'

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
