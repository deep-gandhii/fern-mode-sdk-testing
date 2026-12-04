# frozen_string_literal: true

module Fern
  module Agents
    module MergeProposals
      module Types
        class BodyReviewAMergeProposalV1ConvaiAgentsAgentIDMergeProposalsMergeProposalIDReviewsPost < ::Fern::Internal::Types::Model
          # The id of an agent. This is returned on agent creation.
          field :agent_id, -> { String }, optional: false, nullable: false
          # Unique identifier for the merge_proposal.
          field :merge_proposal_id, -> { String }, optional: false, nullable: false
          field :state, -> { ::Fern::Types::MergeProposalReviewState }, optional: false, nullable: false
          # Optional comment to leave with the review.
          field :comment, -> { String }, optional: true, nullable: false

          def validate!
            ::Fern::Validator.validate_string!(comment, 'comment', max_length: 4096)
          end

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
  end
end
