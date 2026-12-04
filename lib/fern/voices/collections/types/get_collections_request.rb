# frozen_string_literal: true

module Fern
  module Voices
    module Collections
      module Types
        class GetCollectionsRequest < ::Fern::Internal::Types::Model
          # Collection ID.
          field :collection_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
