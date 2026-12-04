# frozen_string_literal: true

module Fern
  module Types
    # Paginated workspace audit log response.
    class WorkspaceAuditLogsPageResponse < ::Fern::Internal::Types::Model
      field :entries, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkspaceAuditLogEntryResponse] }, optional: false, nullable: false
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      field :next_cursor, -> { String }, optional: false, nullable: true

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
