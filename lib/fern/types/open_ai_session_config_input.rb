# frozen_string_literal: true

module Fern
  module Types
    class OpenAiSessionConfigInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::OpenAiSessionConfigInputType }, optional: true, nullable: false
      field :model, -> { ::Fern::Types::RealtimeModel }, optional: true, nullable: false
      field :instructions, -> { String }, optional: true, nullable: false
      field :output_modalities, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false
      field :audio, -> { ::Fern::Types::OpenAiAudioConfigInput }, optional: true, nullable: false
      field :tools, -> { ::Fern::Internal::Types::Array[::Fern::Types::OpenAiSessionConfigInputToolsItem] }, optional: true, nullable: false
      field :tool_choice, -> { ::Fern::Types::OpenAiSessionConfigInputToolChoice }, optional: true, nullable: false
      field :temperature, -> { Float }, optional: true, nullable: false
      field :max_response_output_tokens, -> { ::Fern::Types::OpenAiSessionConfigInputMaxResponseOutputTokens }, optional: true, nullable: false
      # Maximum wall-clock duration of the session in seconds. The session is closed with code 1000 once it is exceeded.
      field :max_duration_seconds, -> { Integer }, optional: true, nullable: false
      field :turn_detection, -> { ::Fern::Types::OpenAiSessionConfigInputTurnDetection }, optional: true, nullable: true
      field :tracing, -> { ::Fern::Types::OpenAiSessionConfigInputTracing }, optional: true, nullable: true
      field :include, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      field :parallel_tool_calls, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :reasoning, -> { Object }, optional: true, nullable: true
      field :truncation, -> { ::Fern::Types::OpenAiSessionConfigInputTruncation }, optional: true, nullable: true
      field :prompt, -> { Object }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_integer!(max_duration_seconds, 'max_duration_seconds', min: 60, max: 7200)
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
