# frozen_string_literal: true

module Fern
  module Types
    class SpeechEngineResponse < ::Fern::Internal::Types::Model
      # The speech engine resource ID
      field :speech_engine_id, -> { String }, optional: false, nullable: false
      # Human-readable name for the speech engine
      field :name, -> { String }, optional: false, nullable: false
      field :speech_engine, -> { ::Fern::Types::SpeechEngineConfig }, optional: false, nullable: false
      field :asr, -> { ::Fern::Types::AsrConversationalConfig }, optional: false, nullable: false
      field :tts, -> { ::Fern::Types::TtsConversationalConfigOutput }, optional: false, nullable: false
      field :turn, -> { ::Fern::Types::BaseTurnConfig }, optional: false, nullable: false
      field :vad, -> { ::Fern::Types::VadConfig }, optional: false, nullable: false
      field :conversation, -> { ::Fern::Types::ConversationConfigOutput }, optional: false, nullable: false
      field :privacy, -> { ::Fern::Types::PrivacyConfigOutput }, optional: false, nullable: false
      field :call_limits, -> { ::Fern::Types::AgentCallLimits }, optional: false, nullable: false
      field :auth, -> { ::Fern::Types::SpeechEngineAuthConfig }, optional: false, nullable: false
      # ISO language code used by the speech engine (e.g. 'en')
      field :language, -> { String }, optional: false, nullable: false
      # Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.
      field :cascade_timeout_seconds, -> { Float }, optional: false, nullable: false
      # Arbitrary tags for categorization and filtering
      field :tags, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :overrides, -> { ::Fern::Types::SpeechEngineConversationInitiationClientDataConfig }, optional: false, nullable: false
      field :metadata, -> { ::Fern::Types::AgentMetadataDbModel }, optional: false, nullable: false
      # The access information of the speech engine for the user
      field :access_info, -> { ::Fern::Types::ResourceAccessInfo }, optional: true, nullable: false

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
