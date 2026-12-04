# frozen_string_literal: true

module Fern
  module Workspace
    module Invites
      module Types
        class BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost < ::Fern::Internal::Types::Model
          # The email of the customer
          field :emails, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
          # The seat type of the user
          field :seat_type, -> { ::Fern::Types::SeatType }, optional: true, nullable: false
          # The group ids of the user
          field :group_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
          # Monthly credit usage limit for the invitee. Omit or set to null for no custom cap.
          field :usage_limit, -> { Integer }, optional: true, nullable: true

          def validate!
            ::Fern::Validator.validate_integer!(usage_limit, 'usage_limit', min: 0)
          end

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
