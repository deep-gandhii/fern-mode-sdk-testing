# frozen_string_literal: true

module Fern
  module Types
    class AgentChatResponsePartClientEvent < ::Fern::Internal::Types::Model
      field :text_response_part, -> { ::Fern::Types::AgentChatResponsePartClientEventData }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::AgentChatResponsePartClientEventType }, optional: true, nullable: false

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
