# frozen_string_literal: true

module Fern
  module Types
    class CaptionStyleModel < ::Fern::Internal::Types::Model
      field :template, -> { ::Fern::Types::CaptionStyleTemplateModel }, optional: true, nullable: true
      field :text_font, -> { String }, optional: true, nullable: true
      field :text_scale, -> { Float }, optional: true, nullable: true
      field :text_color, -> { String }, optional: true, nullable: true
      field :text_align, -> { ::Fern::Types::CaptionStyleModelTextAlign }, optional: true, nullable: true
      field :text_style, -> { ::Fern::Types::CaptionStyleModelTextStyle }, optional: true, nullable: true
      field :text_weight, -> { ::Fern::Types::CaptionStyleModelTextWeight }, optional: true, nullable: true
      field :text_transform, -> { ::Fern::Types::CaptionStyleModelTextTransform }, optional: true, nullable: true
      field :text_blend_mode, -> { ::Fern::Types::CaptionStyleModelTextBlendMode }, optional: true, nullable: true
      field :text_shadow, -> { ::Fern::Types::StudioTextStyleShadowModel }, optional: true, nullable: true
      field :text_outline, -> { ::Fern::Types::StudioTextStyleOutlineModel }, optional: true, nullable: true
      field :background_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :background_color, -> { String }, optional: true, nullable: true
      field :background_opacity, -> { Float }, optional: true, nullable: true
      field :background_blur, -> { Float }, optional: true, nullable: true
      field :background_border_radius, -> { Float }, optional: true, nullable: true
      field :word_highlights_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :word_highlights_color, -> { String }, optional: true, nullable: true
      field :word_highlights_background_color, -> { String }, optional: true, nullable: true
      field :word_highlights_opacity, -> { Float }, optional: true, nullable: true
      field :word_highlights_border_radius, -> { Float }, optional: true, nullable: true
      field :word_highlights_blur, -> { Float }, optional: true, nullable: true
      field :section_animation, -> { ::Fern::Types::CaptionStyleSectionAnimationModel }, optional: true, nullable: true
      field :word_animation, -> { ::Fern::Types::CaptionStyleWordAnimationModel }, optional: true, nullable: true
      field :character_animation, -> { ::Fern::Types::CaptionStyleCharacterAnimationModel }, optional: true, nullable: true
      field :cursor_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :width_pct, -> { Float }, optional: true, nullable: true
      field :horizontal_placement, -> { ::Fern::Types::CaptionStyleHorizontalPlacementModel }, optional: true, nullable: true
      field :vertical_placement, -> { ::Fern::Types::CaptionStyleVerticalPlacementModel }, optional: true, nullable: true
      field :auto_break_enabled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: true
      field :max_lines_per_section, -> { Integer }, optional: true, nullable: true
      field :max_words_per_line, -> { Integer }, optional: true, nullable: true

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
