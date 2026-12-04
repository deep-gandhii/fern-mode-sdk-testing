# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistoryExotelPhoneCallModel < ::Fern::Internal::Types::Model
      field :direction, -> { ::Fern::Types::TelephonyDirection }, optional: false, nullable: false
      field :phone_number_id, -> { String }, optional: false, nullable: false
      field :agent_number, -> { String }, optional: false, nullable: false
      field :external_number, -> { String }, optional: false, nullable: false
      field :call_result, -> { ::Fern::Types::CallResult }, optional: true, nullable: false
      field :type, -> { ::Fern::Types::ConversationHistoryExotelPhoneCallModelType }, optional: true, nullable: false
      field :stream_sid, -> { String }, optional: false, nullable: false
      field :call_sid, -> { String }, optional: false, nullable: false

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
