# frozen_string_literal: true

module Fern
  module Types
    module TransferToAgentToolResultSuccessModelOutputBranchInfo
      extend ::Fern::Internal::Types::Union

      discriminant :branch_reason
      member -> { ::Fern::Types::TransferBranchInfoConfigured }, key: 'configured'
      member -> { ::Fern::Types::TransferBranchInfoDefaultingToMain }, key: 'defaulting_to_main'
      member -> { ::Fern::Types::TransferBranchInfoTrafficSplit }, key: 'traffic_split'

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
