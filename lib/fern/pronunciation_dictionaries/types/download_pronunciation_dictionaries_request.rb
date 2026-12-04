# frozen_string_literal: true

module Fern
  module PronunciationDictionaries
    module Types
      class DownloadPronunciationDictionariesRequest < ::Fern::Internal::Types::Model
        # The id of the pronunciation dictionary
        field :dictionary_id, -> { String }, optional: false, nullable: false

        # The id of the pronunciation dictionary version
        field :version_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
