import { expect, test } from '@playwright/test'
import { projects } from '../src/data/projects'

test('shared project search survives a detail visit and resets from the keyboard', async ({
  page,
}) => {
  const path = '/work?category=Mobile&q=Flutter'
  await page.goto(path)
  const main = page.getByRole('main')
  const search = main.getByRole('searchbox', { name: 'Search projects' })
  const mobile = main.getByRole('button', { name: 'Mobile', exact: true })
  const project = main.getByRole('link', { name: /^Hisaab\b/ }).first()

  await expect(search).toHaveValue('Flutter')
  await expect(mobile).toHaveAttribute('aria-pressed', 'true')
  await expect(project).toContainText('Flutter')
  await project.click()
  await expect(page).toHaveURL('/work/hisaab')
  await page.goBack()
  await expect(page).toHaveURL(path)
  await expect(search).toHaveValue('Flutter')

  await main.getByRole('button', { name: 'Clear search' }).press('Enter')
  await expect(search).toBeFocused()
  await expect(page).toHaveURL('/work?category=Mobile')
  await expect(mobile).toHaveAttribute('aria-pressed', 'true')
  await search.fill('Flutter')
  await main.getByRole('button', { name: 'Clear all filters' }).press('Enter')
  await expect(search).toBeFocused()
  await expect(search).toHaveValue('')
  await expect(page).toHaveURL('/work')
  await expect(main.getByRole('status')).toHaveText(projects.length + ' projects')
})
