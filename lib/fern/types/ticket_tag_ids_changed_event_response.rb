# frozen_string_literal: true

module Fern
  module Types
    class TicketTagIDsChangedEventResponse < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :visibility, -> { ::Fern::Types::TicketEventVisibility }, optional: false, nullable: false
      field :author, -> { ::Fern::Types::TicketTagIDsChangedEventResponseAuthor }, optional: false, nullable: false
      field :created_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :type, -> { ::Fern::Types::TicketTagIDsChangedEventResponseType }, optional: false, nullable: false
      field :before, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      field :after, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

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
