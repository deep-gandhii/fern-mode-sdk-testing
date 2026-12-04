# frozen_string_literal: true

module Fern
  module Agents
    module Conversations
      module Tags
        module Types
          class AssignConversationTagsRequestModel < ::Fern::Internal::Types::Model
            field :conversation_id, -> { String }, optional: false, nullable: false
            # Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op.
            field :tag_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

            def validate!
              ::Fern::Validator.validate_array!(tag_ids, 'tag_ids', min_items: 1, max_items: 50)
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
end
