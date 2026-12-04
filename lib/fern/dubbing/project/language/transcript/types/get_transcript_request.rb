# frozen_string_literal: true

module Fern
  module Dubbing
    module Project
      module Language
        module Transcript
          module Types
            class GetTranscriptRequest < ::Fern::Internal::Types::Model
              # Identifier of the dubbing project.
              field :project_id, -> { String }, optional: false, nullable: false

              # Identifier of the language target.
              field :language_id, -> { String }, optional: false, nullable: false
            end
          end
        end
      end
    end
  end
end
