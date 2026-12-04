# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Tags
        module Types
          class DeleteTagsRequest < ::Fern::Internal::Types::Model
            field :tag_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
