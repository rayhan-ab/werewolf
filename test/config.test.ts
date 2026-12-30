import { describe, expect, it } from 'vitest'
import { rolesFor } from '../src/engine/config'

describe('role split', () => {
  it.each([
    [4, 1, 0],
    [5, 1, 1],
    [6, 1, 1],
    [7, 2, 1],
    [10, 2, 1],
    [11, 3, 1],
    [12, 3, 1]
  ])('%i players get %i wolves, 1 seer and %i doctor', (count, wolves, doctors) => {
    const roles = rolesFor(count)
    expect(roles).toHaveLength(count)
    expect(roles.filter(r => r === 'werewolf')).toHaveLength(wolves)
    expect(roles.filter(r => r === 'seer')).toHaveLength(1)
    expect(roles.filter(r => r === 'doctor')).toHaveLength(doctors)
  })
})
