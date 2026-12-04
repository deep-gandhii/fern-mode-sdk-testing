# frozen_string_literal: true

module Fern
  module Music
    module Finetunes
      module Types
        class DeleteFinetunesRequest < ::Fern::Internal::Types::Model
          field :finetune_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
