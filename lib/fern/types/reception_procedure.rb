# frozen_string_literal: true

module Fern
  module Types
    # A standard operating procedure (SOP) the receptionist can run on calls.
    class ReceptionProcedure < ::Fern::Internal::Types::Model
      field :name, -> { String }, optional: false, nullable: false
      field :trigger, -> { String }, optional: false, nullable: false
      # Step-by-step instructions, as markdown.
      field :body, -> { String }, optional: true, nullable: false
      # ID of the procedure.
      field :id, -> { String }, optional: true, nullable: false
      # Unix timestamp (seconds since epoch)
      field :created_at_unix, -> { Integer }, optional: true, nullable: false
      # Set when the procedure was copied from an integration's template; null for procedures you create.
      field :source_key, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_string!(body, 'body', max_length: 40_000)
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
