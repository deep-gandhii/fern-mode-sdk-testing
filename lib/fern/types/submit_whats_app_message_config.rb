# frozen_string_literal: true

module Fern
  module Types
    class SubmitWhatsAppMessageConfig < ::Fern::Internal::Types::Model
      field :mode, -> { ::Fern::Types::SubmitWhatsAppMessageConfigMode }, optional: true, nullable: false
      # Names the approved Meta template to send. The server loads the template
      # itself, so the client never supplies its components.
      field :template, -> { ::Fern::Types::SubmitWhatsAppTemplateRef }, optional: false, nullable: false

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
