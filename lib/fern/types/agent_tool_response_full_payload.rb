# frozen_string_literal: true

module Fern
  module Types
    class AgentToolResponseFullPayload < ::Fern::Internal::Types::Model
      field :agent_tool_response_full_payload, -> { ::Fern::Types::AgentToolResponseFullPayloadAgentToolResponseFullPayload }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::AgentToolResponseFullPayloadType }, optional: true, nullable: false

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
