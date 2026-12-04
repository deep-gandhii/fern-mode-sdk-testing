# frozen_string_literal: true

module Fern
  module Agents
    module BatchCalls
      module Types
        class BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPost < ::Fern::Internal::Types::Model
          field :call_name, -> { String }, optional: false, nullable: false
          field :agent_id, -> { String }, optional: false, nullable: false
          field :recipients, -> { ::Fern::Internal::Types::Array[::Fern::Types::OutboundCallRecipient] }, optional: false, nullable: false
          field :scheduled_time_unix, -> { Integer }, optional: true, nullable: true
          field :agent_phone_number_id, -> { String }, optional: true, nullable: true
          field :whatsapp_params, -> { ::Fern::Types::BatchCallWhatsAppParams }, optional: true, nullable: true
          field :timezone, -> { String }, optional: true, nullable: true
          field :branch_id, -> { String }, optional: true, nullable: true
          field :environment, -> { String }, optional: true, nullable: true
          field :telephony_call_config, -> { ::Fern::Types::TelephonyCallConfigInput }, optional: true, nullable: false
          # Maximum number of simultaneous calls for this batch. When set, dispatch is governed by this limit rather than workspace/agent capacity percentages.
          field :target_concurrency_limit, -> { Integer }, optional: true, nullable: true

          def validate!
            ::Fern::Validator.validate_array!(recipients, 'recipients', max_items: 10_000)
            ::Fern::Validator.validate_integer!(target_concurrency_limit, 'target_concurrency_limit', min: 1)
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
