# frozen_string_literal: true

module Fern
  module Agents
    module Tools
      module Types
        class UpdateToolsRequest < ::Fern::Internal::Types::Model
          # ID of the requested tool.
          field :tool_id, -> { String }, optional: false, nullable: false

          field :body, -> { ::Fern::Types::ToolRequestModel }, optional: false, nullable: false
        end
      end
    end
  end
end
