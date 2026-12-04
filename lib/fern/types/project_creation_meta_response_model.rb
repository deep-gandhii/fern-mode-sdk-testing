# frozen_string_literal: true

module Fern
  module Types
    class ProjectCreationMetaResponseModel < ::Fern::Internal::Types::Model
      # The progress of the project creation.
      field :creation_progress, -> { Float }, optional: false, nullable: false
      # The status of the project creation action.
      field :status, -> { ::Fern::Types::ProjectCreationMetaResponseModelStatus }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::ProjectCreationMetaType }, optional: false, nullable: false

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
