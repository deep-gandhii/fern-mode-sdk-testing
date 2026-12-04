# frozen_string_literal: true

module Fern
  module Types
    module McpToolApprovalPolicy
      extend ::Fern::Internal::Types::Enum

      AUTO_APPROVED = :auto_approved
      REQUIRES_APPROVAL = :requires_approval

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
