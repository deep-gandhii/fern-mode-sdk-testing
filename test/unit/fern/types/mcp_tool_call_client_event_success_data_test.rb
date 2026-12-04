# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class McpToolCallClientEventSuccessDataTest < Minitest::Test
  def test_round_trip
    wire = { 'service_id' => 'test-value', 'tool_call_id' => 'test-value', 'tool_name' => 'test-value', 'tool_description' => 'test-value', 'parameters' => {}, 'timestamp' => 'test-value', 'state' => 'success', 'result' => [{}] }

    instance = ::Fern::Types::McpToolCallClientEventSuccessData.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
