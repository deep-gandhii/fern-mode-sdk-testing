# frozen_string_literal: true

module Fern
  module Types
    class ConversationAgentResponseAgentResponseEvent < ::Fern::Internal::Types::Model
      field :agent_response, -> { String }, optional: false, nullable: false
      field :event_id, -> { Integer }, optional: false, nullable: false
      field :response_id, -> { String }, optional: false, nullable: false
      field :in_response_to_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :response_type, -> { ::Fern::Types::ConversationAgentResponseAgentResponseEventResponseType }, optional: true, nullable: false
      field :attachments, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationAgentResponseAgentResponseEventAttachmentsItem] }, optional: true, nullable: false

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
