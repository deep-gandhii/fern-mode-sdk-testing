# frozen_string_literal: true

module Fern
  module Agents
    module Whatsapp
      module Types
        module BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostTemplateParamsItem
          extend ::Fern::Internal::Types::Union

          discriminant :type
          member -> { ::Fern::Types::WhatsAppTemplateBodyComponentParams }, key: 'body'
          member -> { ::Fern::Types::WhatsAppTemplateButtonComponentParams }, key: 'button'
          member -> { ::Fern::Types::WhatsAppTemplateHeaderComponentParams }, key: 'header'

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
