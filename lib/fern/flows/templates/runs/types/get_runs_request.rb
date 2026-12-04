# frozen_string_literal: true

module Fern
  module Flows
    module Templates
      module Runs
        module Types
          class GetRunsRequest < ::Fern::Internal::Types::Model
            # The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.
            field :template_id, -> { String }, optional: false, nullable: false

            field :run_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
