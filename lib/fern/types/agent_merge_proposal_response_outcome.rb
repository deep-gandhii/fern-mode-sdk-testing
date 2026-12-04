# frozen_string_literal: true

module Fern
  module Types
    module AgentMergeProposalResponseOutcome
      extend ::Fern::Internal::Types::Union

      discriminant :status
      member -> { ::Fern::Types::ClosedOutcome }, key: 'closed'
      member -> { ::Fern::Types::MergedOutcome }, key: 'merged'
      member -> { ::Fern::Types::OpenOutcome }, key: 'open'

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
