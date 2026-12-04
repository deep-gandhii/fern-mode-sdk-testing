# frozen_string_literal: true

module Fern
  module Tokens
    module SingleUse
      module Types
        class CreateSingleUseRequest < ::Fern::Internal::Types::Model
          field :token_type, -> { ::Fern::Types::SingleUseTokenType }, optional: false, nullable: false

          # Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.
          field :max_session_duration_seconds, -> { Integer }, optional: true, nullable: true
        end
      end
    end
  end
end
