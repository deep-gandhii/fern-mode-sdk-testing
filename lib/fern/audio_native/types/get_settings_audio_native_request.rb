# frozen_string_literal: true

module Fern
  module AudioNative
    module Types
      class GetSettingsAudioNativeRequest < ::Fern::Internal::Types::Model
        # The ID of the Studio project.
        field :project_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
