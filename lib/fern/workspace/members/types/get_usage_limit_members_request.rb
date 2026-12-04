# frozen_string_literal: true

module Fern
  module Workspace
    module Members
      module Types
        class GetUsageLimitMembersRequest < ::Fern::Internal::Types::Model
          # User ID of the target user.
          field :user_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
