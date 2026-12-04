# frozen_string_literal: true

module Fern
  module Types
    class BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIDRenderLanguagePost < ::Fern::Internal::Types::Model
      field :render_type, -> { ::Fern::Types::RenderType }, optional: false, nullable: false
      # Whether to normalize the volume of the rendered audio.
      field :normalize_volume, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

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
