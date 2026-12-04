# frozen_string_literal: true

module Fern
  module PronunciationDictionaries
    module Types
      class GetPronunciationDictionariesRequest < ::Fern::Internal::Types::Model
        # The id of the pronunciation dictionary
        field :pronunciation_dictionary_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
