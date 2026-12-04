# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AgentDeploymentPercentageStrategyTest < Minitest::Test
  def test_round_trip
    wire = { 'type' => 'percentage', 'traffic_percentage' => 0 }

    instance = ::Fern::Types::AgentDeploymentPercentageStrategy.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
