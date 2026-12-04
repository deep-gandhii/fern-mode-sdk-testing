# frozen_string_literal: true

module Fern
  module Types
    module UpdateAnalysisItemAttachmentsResponseModelResultsItem
      extend ::Fern::Internal::Types::Union

      discriminant :status
      member -> { ::Fern::Types::BatchFailureResponseModel }, key: 'failure'
      member -> { ::Fern::Types::BatchSuccessResponseModelAnalysisItemAttachmentResultData }, key: 'success'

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
