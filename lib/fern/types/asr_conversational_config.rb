# frozen_string_literal: true

module Fern
  module Types
    class AsrConversationalConfig < ::Fern::Internal::Types::Model
      field :quality, -> { ::Fern::Types::AsrQuality }, optional: true, nullable: false
      field :provider, -> { ::Fern::Types::AsrProvider }, optional: true, nullable: false
      field :user_input_audio_format, -> { ::Fern::Types::AsrInputFormat }, optional: true, nullable: false
      # Keywords to boost prediction probability for
      field :keywords, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: false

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
