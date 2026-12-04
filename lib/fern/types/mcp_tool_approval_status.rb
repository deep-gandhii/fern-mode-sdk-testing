# frozen_string_literal: true

module Fern
  module Types
    # Derived approval state for a currently discovered MCP tool.
    class McpToolApprovalStatus < ::Fern::Internal::Types::Model
      # Canonical MCP tool identifier in the form mcp:<server_id>:<tool_name>
      field :tool_id, -> { String }, optional: false, nullable: false
      # Whether a discovered MCP tool has an approval and whether it still matches.
      field :state, -> { ::Fern::Types::McpToolApprovalState }, optional: false, nullable: false
      # Stored execution policy. Set when the tool has an approval.
      field :approval_policy, -> { ::Fern::Types::McpToolApprovalPolicy }, optional: true, nullable: false
      # Previously approved definition, included when the tool needs review and a snapshot exists.
      field :approved_definition, -> { ::Fern::Types::McpApprovedToolDefinition }, optional: true, nullable: true

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
