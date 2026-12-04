# frozen_string_literal: true

module Fern
  module Voices
    module Collections
      module Types
        class RemoveVoiceCollectionsRequest < ::Fern::Internal::Types::Model
          # Collection ID.
          field :collection_id, -> { String }, optional: false, nullable: false

          # Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
          field :voice_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
