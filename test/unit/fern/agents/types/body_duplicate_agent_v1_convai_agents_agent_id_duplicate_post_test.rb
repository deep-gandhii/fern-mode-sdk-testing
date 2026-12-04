# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class BodyDuplicateAgentV1ConvaiAgentsAgentIDDuplicatePostTest < Minitest::Test
  def test_round_trip
    wire = { 'name' => 'test-value' }

    instance = ::Fern::Agents::Types::BodyDuplicateAgentV1ConvaiAgentsAgentIDDuplicatePost.new(wire)

    assert_equal(wire, instance.to_h.except('agent_id'))
  end
end
