# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class UserVoiceCollectionResponseModelTest < Minitest::Test
  def test_round_trip
    wire = { 'collection_id' => 'test-value', 'title' => 'test-value', 'icon' => 'test-value', 'permission_on_resource' => 'admin' }

    instance = ::Fern::Types::UserVoiceCollectionResponseModel.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
