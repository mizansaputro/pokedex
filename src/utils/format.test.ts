import { describe, expect, it } from 'vitest'
import {
  formatDexId,
  formatHeight,
  formatStatLabel,
  formatWeight,
  titleCase,
} from './format'

describe('format utils', () => {
  it('pads dex ids to four digits', () => {
    expect(formatDexId(25)).toBe('#0025')
    expect(formatDexId(1302)).toBe('#1302')
  })

  it('title-cases hyphenated names', () => {
    expect(titleCase('mr-mime')).toBe('Mr Mime')
    expect(titleCase('pikachu')).toBe('Pikachu')
  })

  it('converts height (dm) to metres', () => {
    expect(formatHeight(4)).toBe('0.4 m')
  })

  it('converts weight (hg) to kilograms', () => {
    expect(formatWeight(60)).toBe('6.0 kg')
  })

  it('maps known stat keys to readable labels', () => {
    expect(formatStatLabel('special-attack')).toBe('Sp. Atk')
    expect(formatStatLabel('hp')).toBe('HP')
  })

  it('falls back to title case for unknown stat keys', () => {
    expect(formatStatLabel('accuracy')).toBe('Accuracy')
  })
})
