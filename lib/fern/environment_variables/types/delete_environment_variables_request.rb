# frozen_string_literal: true

module Fern
  module EnvironmentVariables
    module Types
      class DeleteEnvironmentVariablesRequest < ::Fern::Internal::Types::Model
        field :env_var_id, -> { String }, optional: false, nullable: false
      end
    end
  end
end
