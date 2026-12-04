# frozen_string_literal: true

module Fern
  module Voices
    module Settings
      module Types
        class GetSettingsRequest < ::Fern::Internal::Types::Model
          # Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
          field :voice_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
