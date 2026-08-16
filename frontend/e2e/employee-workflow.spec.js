import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('Employee Management System E2E Tests', () => {
  test('should load home page', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('h2')).toContainText('Welcome to Employee Management System');
  });

  test('should navigate to employees list', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('text=View Employees');
    await expect(page).toHaveURL(`${BASE_URL}/employees`);
    await expect(page.locator('h2')).toContainText('Employees');
  });

  test('should add new employee successfully', async ({ page }) => {
    await page.goto(`${BASE_URL}/add`);
    
    // Fill form
    await page.fill('input[name="name"]', 'Test Employee');
    await page.fill('input[name="email"]', `test-${Date.now()}@example.com`);
    await page.fill('input[name="department"]', 'Testing');
    await page.fill('input[name="salary"]', '50000');

    // Submit form
    await page.click('button:has-text("Save Employee")');

    // Check success message
    await expect(page.locator('.alert-success')).toBeVisible();
  });

  test('should show validation error for empty name', async ({ page }) => {
    await page.goto(`${BASE_URL}/add`);
    
    // Fill only required fields (skip name)
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="department"]', 'Testing');
    await page.fill('input[name="salary"]', '50000');

    // Click outside to trigger blur
    await page.click('button:has-text("Save Employee")');

    // Check error message
    await expect(page.locator('text=Name is required')).toBeVisible();
  });

  test('should show validation error for invalid email', async ({ page }) => {
    await page.goto(`${BASE_URL}/add`);
    
    await page.fill('input[name="name"]', 'Test Employee');
    await page.fill('input[name="email"]', 'invalid-email');
    await page.fill('input[name="department"]', 'Testing');
    await page.fill('input[name="salary"]', '50000');

    // Click button to trigger validation
    await page.click('button:has-text("Save Employee")');

    // Check error message
    await expect(page.locator('text=/enter a valid email/i')).toBeVisible();
  });

  test('should navigate to edit employee page', async ({ page }) => {
    await page.goto(`${BASE_URL}/employees`);
    
    // Wait for table to load
    await page.waitForSelector('table');
    
    // Click first edit button
    const editButtons = await page.locator('button:has-text("Edit")');
    if (await editButtons.count() > 0) {
      await editButtons.first().click();
      await expect(page).toHaveURL(/\/edit\/\d+/);
      await expect(page.locator('h2')).toContainText('Edit Employee');
    }
  });

  test('should show home page features', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const features = page.locator('.features li');
    await expect(features).toContainText('View all employees');
    await expect(features).toContainText('Add new employees');
    await expect(features).toContainText('Edit employee details');
    await expect(features).toContainText('Delete employees');
  });

  test('should have proper navigation links', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const viewEmployeesLink = page.locator('a:has-text("View Employees")');
    const addEmployeeLink = page.locator('a:has-text("Add New Employee")');
    
    await expect(viewEmployeesLink).toHaveAttribute('href', '/employees');
    await expect(addEmployeeLink).toHaveAttribute('href', '/add');
  });
});
