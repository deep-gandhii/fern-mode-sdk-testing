# frozen_string_literal: true

module Fern
  module Flows
    module TextToSpeech
      module Types
        class GetTextToSpeechRequest < ::Fern::Internal::Types::Model
          field :generation_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
