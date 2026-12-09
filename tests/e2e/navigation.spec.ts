import { expect, test } from '@playwright/test'
import { sections } from '../../src/data/portfolio'

test('responsive navigation supports all portfolio routes', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.screenshot({ path: `test-results/home-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
  for (const section of sections) {
    if (isMobile) await page.getByRole('button', { name: /menu/i }).click()
    await page.getByRole('navigation').getByRole('link', { name: section.label, exact: true }).click()
    await expect(page).toHaveURL(section.path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(section.path === '/' ? 'Jean Louis Broodryk' : section.label)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    if (isMobile) await expect(page.getByRole('navigation')).toBeHidden()
  }
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Contact', exact: true })).toBeVisible()
})

test('skip link and mobile escape support keyboard navigation', async ({ page, isMobile }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  if (isMobile) {
    const menu = page.getByRole('button', { name: /menu/i })
    await menu.click()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  }
})
