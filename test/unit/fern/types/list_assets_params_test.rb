# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class ListAssetsParamsTest < Minitest::Test
  def test_round_trip
    wire = { 'list_kwargs' => {}, 'smb_tool_type' => 'list_assets' }

    instance = ::Fern::Types::ListAssetsParams.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
