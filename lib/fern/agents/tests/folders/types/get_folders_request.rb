# frozen_string_literal: true

module Fern
  module Agents
    module Tests
      module Folders
        module Types
          class GetFoldersRequest < ::Fern::Internal::Types::Model
            # The folder ID.
            field :folder_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
