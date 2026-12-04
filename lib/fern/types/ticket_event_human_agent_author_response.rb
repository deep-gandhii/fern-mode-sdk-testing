# frozen_string_literal: true

module Fern
  module Types
    class TicketEventHumanAgentAuthorResponse < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::TicketEventHumanAgentAuthorResponseType }, optional: false, nullable: false
      field :id, -> { String }, optional: false, nullable: false
      field :name, -> { String }, optional: false, nullable: true
      field :email, -> { String }, optional: false, nullable: true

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
