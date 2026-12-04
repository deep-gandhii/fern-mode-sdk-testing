# frozen_string_literal: true

module Fern
  module Types
    class DefaultSharingGroupResponseModel < ::Fern::Internal::Types::Model
      field :group, -> { ::Fern::Types::WorkspaceGroupResponseModel }, optional: false, nullable: false
      # The permission level to grant to the group
      field :permission_level, -> { ::Fern::Types::DefaultSharingGroupResponseModelPermissionLevel }, optional: false, nullable: false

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
