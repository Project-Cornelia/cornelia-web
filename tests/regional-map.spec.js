import { test, expect } from '@playwright/test'

test('regional map renders coloured regions and updates the panel', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'A movement that travels' })).toBeVisible()
  await page.locator('#regional-impact').scrollIntoViewIfNeeded()

  const regions = page.locator('#regional-impact .st')
  await expect(regions).toHaveCount(7)

  const fills = await regions.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).fill),
  )
  for (const fill of fills) {
    expect(fill).not.toBe('rgb(0, 0, 0)')
  }

  await page
    .locator('#regional-impact .pills')
    .getByRole('button', { name: 'Bihar', exact: true })
    .click()
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('Bihar')
  await expect(page.locator('#regional-impact .badge')).toHaveText('Planned area of operation')

  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('South Asia Overview')

  expect(errors).toEqual([])
})

test('regional map tooltip and keyboard selection work', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await page.locator('#regional-impact').scrollIntoViewIfNeeded()

  await page.locator('#regional-impact .st[data-region="chhattisgarh"]').hover()
  const tip = page.locator('#regional-impact .cmap-tip')
  await expect(tip).toHaveClass(/on/)
  await expect(tip).toContainText('Chhattisgarh')

  await page.locator('#regional-impact .st[data-region="nepal"]').focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('Nepal (National)')
  await expect(page.locator('#regional-impact .badge')).toHaveText('Active · sessions held')

  expect(errors).toEqual([])
})
