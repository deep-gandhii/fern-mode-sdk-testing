# frozen_string_literal: true

module Fern
  module Types
    class FieldConflict < ::Fern::Internal::Types::Model
      # Identifier of the conflicting field relative to its section: a dot-path within conversation_config/platform_settings (e.g. `tts.voice_id`), a procedure id, or a workflow path: `nodes.<id>`, `edges.<id>`, or the name of a top-level workflow setting.
      field :path, -> { String }, optional: false, nullable: false
      field :section, -> { ::Fern::Types::ConflictSection }, optional: false, nullable: false
      # Value at the common ancestor (merge base).
      field :base_value, -> { Object }, optional: true, nullable: false
      # Value on the source branch tip.
      field :source_value, -> { Object }, optional: true, nullable: false
      # Value on the target branch tip.
      field :target_value, -> { Object }, optional: true, nullable: false
      # Stable identifier of this conflict within a merge.
      field :id, -> { String }, optional: true, nullable: false
      # Whether a resolution of this conflict may use `custom` with a `custom_value` instead of keeping a side.
      field :accepts_custom_value, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
