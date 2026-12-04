# frozen_string_literal: true

module Fern
  module Workspace
    module AuthConnections
      module Types
        class DeleteAuthConnectionsRequest < ::Fern::Internal::Types::Model
          field :auth_connection_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
