# frozen_string_literal: true

module Fern
  module Types
    class ConversationHistorySipTrunkingPhoneCallModel < ::Fern::Internal::Types::Model
      field :direction, -> { ::Fern::Types::TelephonyDirection }, optional: false, nullable: false
      field :phone_number_id, -> { String }, optional: false, nullable: false
      field :agent_number, -> { String }, optional: false, nullable: false
      field :external_number, -> { String }, optional: false, nullable: false
      field :call_result, -> { ::Fern::Types::CallResult }, optional: true, nullable: false
      field :type, -> { ::Fern::Types::ConversationHistorySipTrunkingPhoneCallModelType }, optional: false, nullable: false
      field :call_id, -> { String }, optional: true, nullable: true
      field :call_sid, -> { String }, optional: false, nullable: false
      field :conference_transfer_sip_call_id, -> { String }, optional: true, nullable: true
      field :sip_header_dynamic_variables, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: false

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
