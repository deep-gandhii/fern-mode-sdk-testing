# frozen_string_literal: true

module Fern
  module Types
    # A voice this workspace can use.
    class VoiceReference < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::VoiceReferenceType }, optional: false, nullable: false
      # The ID of a voice in this workspace.
      field :voice_id, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(voice_id, 'voice_id', min_length: 1)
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
