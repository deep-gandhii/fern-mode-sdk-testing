# frozen_string_literal: true

module Fern
  module Agents
    module Tests
      module Types
        class BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost < ::Fern::Internal::Types::Model
          # The IDs of tests or folders to move.
          field :entity_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
          # The folder to move the entities to. If not set, the entities will be moved to the root folder.
          field :move_to, -> { String }, optional: true, nullable: true

          def validate!
            ::Fern::Validator.validate_array!(entity_ids, 'entity_ids', min_items: 1, unique_items: true)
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
