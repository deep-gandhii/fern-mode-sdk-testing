import { describe, it, expect } from '@jest/globals';
import {
  widgetStyles,
  widgetStylesRequest,
  widgetStylesResponse,
} from '../../../../src/api/types/WidgetStyles';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WidgetStyles', () => {
  it('round-trips fully populated', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit base', () => {
    const value = {
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseHover', () => {
    const value = {
      base: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseActive', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseBorder', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseSubtle', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit basePrimary', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit baseError', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accent', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentHover', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentActive', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentBorder', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentSubtle', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accentPrimary', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overlayPadding', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit buttonRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bubbleRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sheetRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      compactSheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit compactSheetRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      dropdownSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dropdownSheetRadius', () => {
    const value = {
      base: 'test-value',
      baseHover: 'test-value',
      baseActive: 'test-value',
      baseBorder: 'test-value',
      baseSubtle: 'test-value',
      basePrimary: 'test-value',
      baseError: 'test-value',
      accent: 'test-value',
      accentHover: 'test-value',
      accentActive: 'test-value',
      accentBorder: 'test-value',
      accentSubtle: 'test-value',
      accentPrimary: 'test-value',
      overlayPadding: 1,
      buttonRadius: 1,
      inputRadius: 1,
      bubbleRadius: 1,
      sheetRadius: 1,
      compactSheetRadius: 1,
    } as never;
    const wire = widgetStylesRequest.jsonOrThrow(value);
    const roundTripped = widgetStylesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
