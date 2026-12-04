# frozen_string_literal: true

module Fern
  module Types
    # Every owner-editable field, including what callers must not hear.
    class OwnerListServicesParams < ::Fern::Internal::Types::Model
      field :list_kwargs, -> { Object }, optional: true, nullable: false
      field :smb_tool_type, -> { ::Fern::Types::OwnerListServicesParamsSmbToolType }, optional: true, nullable: false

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
