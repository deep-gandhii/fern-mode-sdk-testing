# frozen_string_literal: true

module Fern
  module Types
    class AddLeadsResponse < ::Fern::Internal::Types::Model
      field :campaign, -> { ::Fern::Types::CampaignResponse }, optional: false, nullable: false
      # Recipients the campaign didn't have yet.
      field :added, -> { Integer }, optional: false, nullable: false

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
