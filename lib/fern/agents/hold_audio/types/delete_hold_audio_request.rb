# frozen_string_literal: true

module Fern
  module Agents
    module HoldAudio
      module Types
        class DeleteHoldAudioRequest < ::Fern::Internal::Types::Model
          # The id of an agent. This is returned on agent creation.
          field :agent_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
