import { test, expect } from '@playwright/test'

test('PDF flipbook renders, navigates, and supports selectable read mode', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/pdf-test')

  // PDF loads and shows the first page in flip mode
  await expect(page.getByText(/Page 1 of 3/)).toBeVisible({ timeout: 15000 })
  await expect(page.locator('canvas').first()).toBeVisible()

  // Page navigation works both ways
  await page.getByRole('button', { name: 'Next page' }).click()
  await expect(page.getByText(/Page 2 of 3/)).toBeVisible()
  await page.getByRole('button', { name: 'Previous page' }).click()
  await expect(page.getByText(/Page 1 of 3/)).toBeVisible()

  // Keyboard navigation (arrow keys when the viewer is focused)
  await page.getByRole('region', { name: 'Sample document viewer' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByText(/Page 2 of 3/)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByText(/Page 3 of 3/)).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByText(/Page 2 of 3/)).toBeVisible()

  // Read mode renders all pages with a selectable text layer
  await page.getByRole('button', { name: 'Read' }).click()
  await expect(page.locator('.react-pdf__Page__textContent')).toHaveCount(3)
  await expect(page.locator('.react-pdf__Page__textContent').first()).toContainText('Page One - Cornelia')

  expect(errors).toEqual([])
})
