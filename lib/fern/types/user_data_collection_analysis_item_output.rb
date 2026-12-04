# frozen_string_literal: true

module Fern
  module Types
    class UserDataCollectionAnalysisItemOutput < ::Fern::Internal::Types::Model
      field :name, -> { String }, optional: false, nullable: false
      field :source, -> { ::Fern::Types::UserDataCollectionAnalysisItemOutputSource }, optional: true, nullable: false
      # LLM to use for this item. If unset, the attaching agent's analysis_llm default is used.
      field :llm, -> { ::Fern::Types::Llm }, optional: true, nullable: false
      field :kind, -> { ::Fern::Types::UserDataCollectionAnalysisItemOutputKind }, optional: true, nullable: false
      # Schema property for literal JSON types. IMPORTANT: Only ONE of the following fields can be set: description (LLM provides value), dynamic_variable (value from variable), is_system_provided (system provides value), constant_value (fixed value), or is_omitted (parameter is omitted). These are mutually exclusive.
      field :value_schema, -> { ::Fern::Types::DataCollectionValueSchema }, optional: false, nullable: false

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
