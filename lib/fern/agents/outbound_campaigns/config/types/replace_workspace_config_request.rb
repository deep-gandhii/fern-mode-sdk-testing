# frozen_string_literal: true

module Fern
  module Agents
    module OutboundCampaigns
      module Config
        module Types
          class ReplaceWorkspaceConfigRequest < ::Fern::Internal::Types::Model
            # The `version` of the configuration being replaced. Omit it only to create the first configuration.
            field :expected_version, -> { Integer }, optional: true, nullable: true
            field :config, -> { ::Fern::Types::CampaignConfigInput }, optional: false, nullable: false

            def validate!
              ::Fern::Validator.validate_integer!(expected_version, 'expected_version', min: 1)
            end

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
    end
  end
end
