# frozen_string_literal: true

module Fern
  module Agents
    module WhatsappAccounts
      module Types
        class UpdateWhatsAppAccountRequest < ::Fern::Internal::Types::Model
          field :phone_number_id, -> { String }, optional: false, nullable: false
          field :assigned_agent_id, -> { String }, optional: true, nullable: true
          field :enable_messaging, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
          field :enable_audio_message_response, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
          field :enable_typing_indicator, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true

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
