# frozen_string_literal: true

module Fern
  module CustomerSupport
    module SLAPolicies
      module Types
        class UpdateTicketSLAPolicyRequest < ::Fern::Internal::Types::Model
          field :policy_id, -> { String }, optional: false, nullable: false
          field :name, -> { String }, optional: true, nullable: true
          field :description, -> { String }, optional: true, nullable: true
          field :targets, -> { ::Fern::Internal::Types::Array[::Fern::Types::TicketSLAPolicyTargetInput] }, optional: true, nullable: true
          field :archived, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

          def validate!
            ::Fern::Validator.validate_string!(name, 'name', min_length: 1, max_length: 120)
            ::Fern::Validator.validate_string!(description, 'description', max_length: 1000)
            ::Fern::Validator.validate_array!(targets, 'targets', min_items: 1)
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
  end
end
