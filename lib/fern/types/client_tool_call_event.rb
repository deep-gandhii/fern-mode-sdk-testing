# frozen_string_literal: true

module Fern
  module Types
    # `ClientToolCallClientEvent` as a stream event, because its custom `__init__` can't parse its own JSON.
    class ClientToolCallEvent < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ClientToolCallEventType }, optional: true, nullable: false
      field :client_tool_call, -> { ::Fern::Types::ClientToolCallClientEventData }, optional: false, nullable: false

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
