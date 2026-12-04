# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class RealtimeConversationGroupSharingSummaryTest < Minitest::Test
  def test_round_trip
    wire = { 'people_count' => 1, 'shared_with_everyone' => true, 'everyone_role' => 'admin' }

    instance = ::Fern::Types::RealtimeConversationGroupSharingSummary.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
