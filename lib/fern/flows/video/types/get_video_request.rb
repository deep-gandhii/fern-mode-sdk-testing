# frozen_string_literal: true

module Fern
  module Flows
    module Video
      module Types
        class GetVideoRequest < ::Fern::Internal::Types::Model
          field :generation_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
