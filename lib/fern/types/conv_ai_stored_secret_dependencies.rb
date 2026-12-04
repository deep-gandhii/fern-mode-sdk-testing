# frozen_string_literal: true

module Fern
  module Types
    class ConvAiStoredSecretDependencies < ::Fern::Internal::Types::Model
      field :tools, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConvAiStoredSecretDependenciesToolsItem] }, optional: false, nullable: false
      # Whether there are more tool dependents beyond the returned preview
      field :tools_has_more, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :agents, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConvAiStoredSecretDependenciesAgentsItem] }, optional: false, nullable: false
      # Whether there are more agent dependents beyond the returned preview
      field :agents_has_more, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :phone_numbers, -> { ::Fern::Internal::Types::Array[::Fern::Types::DependentPhoneNumberIdentifier] }, optional: true, nullable: false
      # Whether there are more phone number dependents beyond the returned preview
      field :phone_numbers_has_more, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :mcp_servers, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConvAiStoredSecretDependenciesMcpServersItem] }, optional: true, nullable: false
      field :others, -> { ::Fern::Internal::Types::Array[::Fern::Types::SecretDependencyType] }, optional: false, nullable: false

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
