# frozen_string_literal: true

module Fern
  module Types
    class TransferToNumberToolConfigOutput < ::Fern::Internal::Types::Model
      field :system_tool_type, -> { ::Fern::Types::TransferToNumberToolConfigOutputSystemToolType }, optional: true, nullable: false
      field :transfers, -> { ::Fern::Internal::Types::Array[::Fern::Types::PhoneNumberTransfer] }, optional: false, nullable: false
      # Per-provider transfer configuration. Mutually exclusive with `transfers`: a tool sets exactly one of the two. When present, the configuration matching the call's telephony provider is offered to the agent and executed.
      field :transfer_rules, -> { ::Fern::Internal::Types::Array[::Fern::Types::TransferRuleOutput] }, optional: true, nullable: false
      # Whether to play a message to the client while they wait for transfer. Defaults to true for backward compatibility.
      field :enable_client_message, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
