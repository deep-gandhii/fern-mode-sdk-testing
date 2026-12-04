# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostTest < Minitest::Test
  def test_round_trip
    wire = { 'start_time' => 1_577_836_800_000, 'end_time' => 1_577_836_800_000, 'interval_seconds' => 1, 'group_by' => ['product_type'], 'filters' => [{ 'column' => 'test-value', 'operation' => 'in', 'values' => ['test-value'] }], 'time_zone' => 'test-value' }

    instance = ::Fern::Workspace::Usage::Types::BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePost.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
