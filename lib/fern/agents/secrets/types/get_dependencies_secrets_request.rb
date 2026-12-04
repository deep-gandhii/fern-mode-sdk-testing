# frozen_string_literal: true

module Fern
  module Agents
    module Secrets
      module Types
        class GetDependenciesSecretsRequest < ::Fern::Internal::Types::Model
          field :secret_id, -> { String }, optional: false, nullable: false

          field :resource_type, -> { ::Fern::Types::SecretDependencyResourceType }, optional: false, nullable: false

          # How many dependency items to return per page.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Used for fetching next page. Cursor is returned in the response.
          field :cursor, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
