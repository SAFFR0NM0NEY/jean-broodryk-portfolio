import { expect, test } from '@playwright/test'
import { sections } from '../../src/data/portfolio'
import { projects } from '../../src/data/projects'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

test('responsive navigation supports all portfolio routes', async ({ page, isMobile }) => {
  await page.goto('/')
  for (const section of sections) {
    if (isMobile) await page.getByRole('button', { name: /menu/i }).click()
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: section.label, exact: true }).click()
    await expect(page).toHaveURL(section.path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(section.path === '/' ? 'Jean Louis Broodryk' : section.label)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    if (isMobile) await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden()
  }
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Contact', exact: true })).toBeVisible()
})

test('core pages remain readable and present approved content', async ({ page, isMobile }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const route of ['/', '/about', '/experience']) {
    await page.goto(route)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title())
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    await page.screenshot({ path: `test-results/${route === '/' ? 'home' : route.slice(1)}-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
    if (!isMobile) {
      await page.setViewportSize({ width: 820, height: 1180 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      await page.screenshot({ path: `test-results/${route === '/' ? 'home' : route.slice(1)}-tablet.png`, fullPage: true })
      await page.setViewportSize(testInfo.project.use.viewport!)
    }
    if (route === '/') await expect(page.getByText(/14 completed technology certifications/)).toBeVisible()
    if (route === '/about') await expect(page.getByText(/currently awaiting assessment feedback/)).toBeVisible()
    if (route === '/experience') {
      await page.getByRole('link', { name: 'Previous employment', exact: true }).click()
      await expect(page.getByRole('heading', { name: 'Previous employment' })).toBeInViewport()
      await expect(page.getByRole('article')).toHaveCount(7)
    }
  }
  expect(errors).toEqual([])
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

test('remaining pages and project details support responsive review', async ({ page, isMobile }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const route of ['projects', 'expertise', 'certifications', 'education', 'cv', 'contact']) {
    await page.goto(`/${route}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await expect(page.locator('a[href="#"], a[href=""]')).toHaveCount(0)
    await expect(page.locator('a[download]')).toHaveCount(route === 'cv' ? 1 : 0)
    await page.screenshot({ path: `test-results/${route}-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
  }
  await page.goto('/projects')
  await page.getByRole('button', { name: 'Commercial', exact: true }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('article')).toHaveCount(7)
  await page.reload()
  await expect(page.getByRole('article')).toHaveCount(7)
  for (const project of projects) {
    await page.goto(`/projects/${project.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name)
    await expect(page.locator('a[download]')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
  await page.goto('/projects/classweave')
  await page.screenshot({ path: `test-results/project-detail-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
  expect(errors).toEqual([])
})

test('approved CV downloads unchanged and email remains a mailto link', async ({ page, request, isMobile }) => {
  const expectedHash = '6887590dfbff3230d4e3ff8ce297712caa235823e4268eadf6fbd27ae41c991a'
  await page.goto('/cv')
  const link = page.getByRole('link', { name: 'Download approved CV (PDF)' })
  await expect(link).toHaveAttribute('href', '/Jean_Louis_Broodryk_Public_CV.pdf')
  const downloadEvent = page.waitForEvent('download')
  await link.click()
  const download = await downloadEvent
  expect(download.suggestedFilename()).toBe('Jean_Louis_Broodryk_Public_CV.pdf')
  expect(await download.failure()).toBeNull()
  expect(createHash('sha256').update(readFileSync((await download.path())!)).digest('hex')).toBe(expectedHash)
  const pdf = await request.get('/Jean_Louis_Broodryk_Public_CV.pdf')
  expect(pdf.status()).toBe(200)
  expect(pdf.headers()['content-type']).toContain('application/pdf')
  expect(createHash('sha256').update(await pdf.body()).digest('hex')).toBe(expectedHash)
  await expect(page.getByRole('heading', { name: 'Professional profile' })).toBeVisible()
  await page.screenshot({ path: `test-results/cv-v1.1-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
  await page.goto('/contact')
  await expect(page.getByRole('link', { name: 'broodrykjl@gmail.com' })).toHaveAttribute('href', 'mailto:broodrykjl@gmail.com')
  await expect(page.locator('a[href^="tel:"], form, img')).toHaveCount(0)
  await page.screenshot({ path: `test-results/contact-v1.1-${isMobile ? 'mobile' : 'desktop'}.png`, fullPage: true })
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Download CV (PDF)' })).toBeVisible()
  await expect(page.locator('img')).toHaveCount(0)
})

test('static publication assets and metadata are served without a production domain', async ({ request }) => {
  const response = await request.get('/')
  const html = await response.text()
  expect(html).toContain('property="og:title"')
  expect(html).toContain('name="robots" content="index, follow"')
  expect(html).not.toContain('property="og:url"')
  expect((await request.get('/favicon.svg')).status()).toBe(200)
  expect(await (await request.get('/robots.txt')).text()).toContain('Allow: /')
})
