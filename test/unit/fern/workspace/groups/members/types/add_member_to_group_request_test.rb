# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AddMemberToGroupRequestTest < Minitest::Test
  def test_round_trip
    wire = { 'email' => 'test-value' }

    instance = ::Fern::Workspace::Groups::Members::Types::AddMemberToGroupRequest.new(wire)

    assert_equal(wire, instance.to_h.except('group_id'))
  end
end
