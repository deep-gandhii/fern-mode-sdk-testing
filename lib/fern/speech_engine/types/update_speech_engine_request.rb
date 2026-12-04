# frozen_string_literal: true

module Fern
  module SpeechEngine
    module Types
      class UpdateSpeechEngineRequest < ::Fern::Internal::Types::Model
        # The speech engine ID (accepts seng_ or agent_ prefix)
        field :speech_engine_id, -> { String }, optional: false, nullable: false
        field :name, -> { String }, optional: true, nullable: true
        field :speech_engine, -> { ::Fern::Types::SpeechEngineConfig }, optional: true, nullable: false
        field :asr, -> { ::Fern::Types::AsrConversationalConfig }, optional: true, nullable: false
        field :tts, -> { ::Fern::Types::TtsConversationalConfigInput }, optional: true, nullable: false
        field :turn, -> { ::Fern::Types::BaseTurnConfig }, optional: true, nullable: false
        field :vad, -> { ::Fern::Types::VadConfig }, optional: true, nullable: false
        field :conversation, -> { ::Fern::Types::ConversationConfigInput }, optional: true, nullable: false
        field :privacy, -> { ::Fern::Types::PrivacyConfigInput }, optional: true, nullable: false
        field :call_limits, -> { ::Fern::Types::AgentCallLimits }, optional: true, nullable: false
        # Who may start a conversation with this speech engine
        field :auth, -> { ::Fern::Types::SpeechEngineAuthConfig }, optional: true, nullable: false
        field :language, -> { String }, optional: true, nullable: true
        # Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.
        field :cascade_timeout_seconds, -> { Float }, optional: true, nullable: true
        field :tags, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
        field :overrides, -> { ::Fern::Types::SpeechEngineConversationInitiationClientDataConfig }, optional: true, nullable: false

        def validate!
          Validator.validate_number!(cascade_timeout_seconds, 'cascade_timeout_seconds', min: 2, max: 15)
        end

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
end
