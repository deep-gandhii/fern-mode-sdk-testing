# frozen_string_literal: true

module Fern
  module Types
    # Response model representing an MCP Server configuration.
    class McpServerResponseModel < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :config, -> { ::Fern::Types::McpServerConfigOutput }, optional: false, nullable: false
      # The access information of the MCP Server
      field :access_info, -> { ::Fern::Types::ResourceAccessInfo }, optional: true, nullable: false
      # List of agents that depend on this MCP Server.
      field :dependent_agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::McpServerResponseModelDependentAgentsItem] }, optional: true, nullable: false
      field :metadata, -> { ::Fern::Types::McpServerMetadataResponseModel }, optional: false, nullable: false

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
