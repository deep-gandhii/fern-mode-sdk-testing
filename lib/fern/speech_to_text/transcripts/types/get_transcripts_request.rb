# frozen_string_literal: true

module Fern
  module SpeechToText
    module Transcripts
      module Types
        class GetTranscriptsRequest < ::Fern::Internal::Types::Model
          # The unique ID of the transcript to retrieve
          field :transcription_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
