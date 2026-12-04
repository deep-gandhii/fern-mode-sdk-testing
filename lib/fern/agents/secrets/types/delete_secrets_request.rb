# frozen_string_literal: true

module Fern
  module Agents
    module Secrets
      module Types
        class DeleteSecretsRequest < ::Fern::Internal::Types::Model
          field :secret_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
