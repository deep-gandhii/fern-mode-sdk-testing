# frozen_string_literal: true

module Fern
  module Types
    class UserVoiceCollectionResponseModel < ::Fern::Internal::Types::Model
      # The ID of the voice collection.
      field :collection_id, -> { String }, optional: false, nullable: false
      # The title of the voice collection.
      field :title, -> { String }, optional: false, nullable: false
      # The icon of the voice collection.
      field :icon, -> { String }, optional: false, nullable: false
      # The caller's access role on the voice collection.
      field :permission_on_resource, -> { ::Fern::Types::UserVoiceCollectionResponseModelPermissionOnResource }, optional: false, nullable: false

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
