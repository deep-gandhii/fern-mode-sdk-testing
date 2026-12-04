# frozen_string_literal: true

module Fern
  module Types
    class TransferToAgentToolConfigOutput < ::Fern::Internal::Types::Model
      field :system_tool_type, -> { ::Fern::Types::TransferToAgentToolConfigOutputSystemToolType }, optional: true, nullable: false
      field :transfers, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentTransferOutput] }, optional: false, nullable: false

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
