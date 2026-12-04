# frozen_string_literal: true

module Fern
  module Flows
    module Image
      module Types
        class GetImageRequest < ::Fern::Internal::Types::Model
          field :generation_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
