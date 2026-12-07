import { test, expect } from '@playwright/test'

test('regional map renders full India with shading and India metrics', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'From India, for South Asia.' })).toBeVisible()
  await page.locator('#regional-impact').scrollIntoViewIfNeeded()

  // Shading: 28 pale + 5 active (Delhi, UP, Chhattisgarh, Karnataka, Nepal) + 3 planned
  await expect(page.locator('#regional-impact .st-base')).toHaveCount(28)
  await expect(page.locator('#regional-impact .st.on')).toHaveCount(5)
  await expect(page.locator('#regional-impact .st.lite')).toHaveCount(3)

  // Two selectable regions (India, Nepal) with metrics, and city pins
  await expect(page.locator('#regional-impact .pill')).toHaveCount(2)
  await expect(page.locator('#regional-impact .metric')).toHaveCount(3)
  await expect(page.locator('#regional-impact .pin')).toHaveCount(3)

  // Colours preserved
  await expect(page.locator('#regional-impact .st.on[data-name="Uttar Pradesh"]')).toHaveCSS(
    'fill',
    'rgb(120, 82, 73)',
  )
  await expect(page.locator('#regional-impact .st.on[data-name="Karnataka"]')).toHaveCSS(
    'fill',
    'rgb(120, 82, 73)',
  )
  await expect(page.locator('#regional-impact .st.lite[data-name="Bihar"]')).toHaveCSS(
    'fill',
    'rgb(237, 217, 209)',
  )

  // Defaults to India with its metrics
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('India')
  await expect(page.locator('#regional-impact .badge')).toHaveText('Active · across the country')
  await expect(page.locator('#regional-impact .metric b').first()).toHaveText('45+')

  expect(errors).toEqual([])
})

test('regional map hover and Nepal selection work', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await page.locator('#regional-impact').scrollIntoViewIfNeeded()

  const tip = page.locator('#regional-impact .cmap-tip')

  // Hovering any Indian state shows India totals
  await page.locator('#regional-impact .st-base[data-name="Maharashtra"]').hover({ force: true })
  await expect(tip).toHaveClass(/on/)
  await expect(tip).toContainText('India')
  await expect(tip).toContainText('45+ sessions')

  // Nepal shows its own stats
  await page.locator('#regional-impact .st[data-region="nepal"]').hover({ force: true })
  await expect(tip).toContainText('Nepal')
  await expect(tip).toContainText('7+ sessions')

  // Selecting Nepal
  await page.locator('#regional-impact .pills').getByRole('button', { name: 'Nepal', exact: true }).click()
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('Kathmandu into Nepal')
  await expect(page.locator('#regional-impact .badge')).toHaveText('Lecture series · 2026')

  // Reset back to India
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.locator('#regional-impact .cmap-title')).toHaveText('India')

  expect(errors).toEqual([])
})
