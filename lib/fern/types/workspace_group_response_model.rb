# frozen_string_literal: true

module Fern
  module Types
    class WorkspaceGroupResponseModel < ::Fern::Internal::Types::Model
      field :name, -> { String }, optional: false, nullable: false
      field :id, -> { String }, optional: false, nullable: false
      field :members, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :permissions, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkspaceGroupPermission] }, optional: false, nullable: true
      field :group_usage_limit, -> { ::Fern::Types::WorkspaceGroupResponseModelGroupUsageLimit }, optional: true, nullable: true
      field :group_pvc_limit, -> { ::Fern::Types::WorkspaceGroupResponseModelGroupPvcLimit }, optional: true, nullable: true
      field :group_concurrency_limit, -> { ::Fern::Types::WorkspaceGroupResponseModelGroupConcurrencyLimit }, optional: true, nullable: true
      field :group_dubbing_concurrency_limit, -> { ::Fern::Types::WorkspaceGroupResponseModelGroupDubbingConcurrencyLimit }, optional: true, nullable: true
      field :group_music_concurrency_limit, -> { ::Fern::Types::WorkspaceGroupResponseModelGroupMusicConcurrencyLimit }, optional: true, nullable: true
      field :character_count, -> { Integer }, optional: true, nullable: true
      field :is_scim_synced, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :scim_group, -> { ::Fern::Types::SCIMGroupResponseModel }, optional: true, nullable: true
      field :scim_frozen, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
