# frozen_string_literal: true

module Fern
  module Types
    class GetVoiceAccentsResponseModel < ::Fern::Internal::Types::Model
      # A list of available voice accents.
      field :accents, -> { ::Fern::Internal::Types::Array[::Fern::Types::VoiceAccentResponseModel] }, optional: false, nullable: false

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
