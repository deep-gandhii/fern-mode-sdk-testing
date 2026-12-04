# frozen_string_literal: true

module Fern
  module Types
    class AttachedSystemEvaluationRef < ::Fern::Internal::Types::Model
      field :source, -> { ::Fern::Types::AttachedSystemEvaluationRefSource }, optional: false, nullable: false
      field :analysis_item_id, -> { ::Fern::Types::SystemEvaluationID }, optional: false, nullable: false
      field :scope, -> { ::Fern::Types::AnalysisScope }, optional: true, nullable: false
      # Optional relative weight for aggregate scoring.
      field :weight, -> { Float }, optional: true, nullable: true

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
