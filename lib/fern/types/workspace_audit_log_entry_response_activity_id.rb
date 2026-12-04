# frozen_string_literal: true

module Fern
  module Types
    module WorkspaceAuditLogEntryResponseActivityID
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::AccountChangeActivityID }
      member -> { ::Fern::Types::AuthenticationActivityID }
      member -> { ::Fern::Types::EntityManagementActivityID }
      member -> { ::Fern::Types::UserAccessManagementActivityID }
      member -> { ::Fern::Types::GroupManagementActivityID }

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
