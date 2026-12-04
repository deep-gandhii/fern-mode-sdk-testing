# frozen_string_literal: true

module Fern
  module Dubbing
    module Types
      class ListDubbingRequest < ::Fern::Internal::Types::Model
        # Used for fetching next page. Cursor is returned in the response.
        field :cursor, -> { String }, optional: true, nullable: true

        # How many dubs to return at maximum. Can not exceed 200, defaults to 100.
        field :page_size, -> { Integer }, optional: true, nullable: true

        # What state the dub is currently in.
        field :dubbing_status, -> { ::Fern::Dubbing::Types::ListDubbingRequestDubbingStatus }, optional: true, nullable: true

        # Filter by dubbing status.
        field :dubbing_statuses, -> { ::Fern::Internal::Types::Array[::Fern::Dubbing::Types::ListDubbingRequestDubbingStatusesItem] }, optional: true, nullable: true

        # Filter by dubbing model generation.
        field :dubbing_models, -> { ::Fern::Internal::Types::Array[::Fern::Dubbing::Types::ListDubbingRequestDubbingModelsItem] }, optional: true, nullable: true

        # Filter by target language code.
        field :target_language_codes, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true

        # Filter by dubbing creation source.
        field :creation_sources, -> { ::Fern::Internal::Types::Array[::Fern::Dubbing::Types::ListDubbingRequestCreationSourcesItem] }, optional: true, nullable: true

        # Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.
        field :filter_by_creator, -> { ::Fern::Dubbing::Types::ListDubbingRequestFilterByCreator }, optional: true, nullable: true

        # The field to use for ordering results from this query.
        field :order_by, -> { ::Fern::Dubbing::Types::ListDubbingRequestOrderBy }, optional: true, nullable: true

        # The order direction to use for results from this query.
        field :order_direction, -> { ::Fern::Dubbing::Types::ListDubbingRequestOrderDirection }, optional: true, nullable: true
      end
    end
  end
end
