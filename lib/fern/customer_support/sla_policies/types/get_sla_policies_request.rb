# frozen_string_literal: true

module Fern
  module CustomerSupport
    module SLAPolicies
      module Types
        class GetSLAPoliciesRequest < ::Fern::Internal::Types::Model
          field :policy_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
