# frozen_string_literal: true

module Fern
  module SpeechEngine
    module Types
      class DuplicateSpeechEngineRequest < ::Fern::Internal::Types::Model
        # The speech engine ID (accepts seng_ or agent_ prefix)
        field :speech_engine_id, -> { String }, optional: false, nullable: false

        field :body, -> { ::Fern::Types::DuplicateSpeechEngineRequest }, optional: true, nullable: false
      end
    end
  end
end
