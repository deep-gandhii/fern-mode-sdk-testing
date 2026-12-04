# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostTest < Minitest::Test
  def test_round_trip
    wire = { 'emails' => ['test-value'], 'seat_type' => 'workspace_admin', 'group_ids' => ['test-value'], 'usage_limit' => 0 }

    instance = ::Fern::Workspace::Invites::Types::BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPost.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
