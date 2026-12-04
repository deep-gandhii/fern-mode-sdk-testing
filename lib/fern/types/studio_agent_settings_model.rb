# frozen_string_literal: true

module Fern
  module Types
    class StudioAgentSettingsModel < ::Fern::Internal::Types::Model
      field :tool_settings, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::StudioAgentToolSettingsModel] }, optional: true, nullable: false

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
