# frozen_string_literal: true

module Fern
  module Agents
    module Dashboard
      module Settings
        module Types
          module PatchConvAiDashboardSettingsRequestChartsItem
            extend ::Fern::Internal::Types::Union

            discriminant :type
            member -> { ::Fern::Types::DashboardCallSuccessChartModel }, key: 'call_success'
            member -> { ::Fern::Types::DashboardCriteriaChartModel }, key: 'criteria'
            member -> { ::Fern::Types::DashboardDataCollectionChartModel }, key: 'data_collection'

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
end
