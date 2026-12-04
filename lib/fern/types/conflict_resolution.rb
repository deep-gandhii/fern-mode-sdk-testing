# frozen_string_literal: true

module Fern
  module Types
    class ConflictResolution < ::Fern::Internal::Types::Model
      # `id` of the conflict this resolves, as the merge or rebase preview reported it.
      field :conflict_id, -> { String }, optional: false, nullable: false
      field :choice, -> { ::Fern::Types::ConflictResolutionChoice }, optional: false, nullable: false
      # Text to keep when `choice` is `custom`, or for a procedure conflict the id of the procedure version to pin. Only conflicts with `accepts_custom_value` take one.
      field :custom_value, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(custom_value, 'custom_value', max_length: 1_000_000)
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
