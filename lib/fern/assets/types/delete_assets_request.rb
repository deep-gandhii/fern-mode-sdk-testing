# frozen_string_literal: true

module Fern
  module Assets
    module Types
      class DeleteAssetsRequest < ::Fern::Internal::Types::Model
        # ID of the asset.
        field :asset_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
