# frozen_string_literal: true

module Fern
  module Types
    class AgentSimulatedChatTestResponseModel < ::Fern::Internal::Types::Model
      field :simulated_conversation, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConversationHistoryTranscriptResponseModel] }, optional: false, nullable: false
      field :analysis, -> { ::Fern::Types::ConversationHistoryAnalysisCommonModel }, optional: false, nullable: false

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
