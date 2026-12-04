# frozen_string_literal: true

module Fern
  module SpeechToText
    module Transcripts
      module Types
        class DeleteTranscriptsRequest < ::Fern::Internal::Types::Model
          # The unique ID of the transcript to delete
          field :transcription_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
