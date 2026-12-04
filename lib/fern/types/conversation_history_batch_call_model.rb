# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryBatchCallModel < ::Fern::Internal::Types::Model
      field :batch_call_id, -> { String }, optional: false, nullable: false
      field :batch_call_recipient_id, -> { String }, optional: false, nullable: false
      field :campaign, -> { ::Fern::Types::BatchCallingCampaignInformation }, optional: true, nullable: true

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
