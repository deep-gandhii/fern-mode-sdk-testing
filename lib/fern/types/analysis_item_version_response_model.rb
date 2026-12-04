# frozen_string_literal: true

module Fern
  module Types
    class AnalysisItemVersionResponseModel < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :version_number, -> { Integer }, optional: false, nullable: false
      field :created_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :definition, -> { ::Fern::Types::AnalysisItemVersionResponseModelDefinition }, optional: false, nullable: false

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
