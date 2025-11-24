import { Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

/**
 * Goals Page Object Model
 * Handles all interactions with the Goals section
 */
export class GoalsPage extends BasePage {
  // Locators
  readonly settingsIcon = '#settings-svg';
  readonly workspaceLink = 'text=Workspace';
  readonly strategyLink = 'text=Strategy';
  readonly goalsLink = 'a:has-text("Goals")';
  readonly newButton = 'button:has-text("New")';
  readonly titleInput = '[placeholder="Enter title"]';
  readonly successMetricsInput = '[placeholder="Enter Success Metrics"]';
  readonly descriptionInput = '[placeholder="Enter description"]';
  readonly colorInput = 'input[name="color"]';
  readonly createButton = 'button:has-text("Create")';
  readonly updateButton = 'button:has-text("Update")';
  readonly deleteButton = 'button:has-text("Delete")';
  readonly userMenu = 'text=AS';
  readonly logoutButton = 'text=Logout';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to Goals section from dashboard
   */
  async navigateToGoals(): Promise<void> {
    await this.page.click(this.settingsIcon);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.workspaceLink);
    await this.page.waitForTimeout(8000);
    await this.page.click(this.strategyLink);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.goalsLink);
    await this.page.waitForLoadState('load');
  }

  /**
   * Create a new goal
   */
  async createGoal(title: string, metrics: string, description: string, colorSelector: string = '.MuiBox-root.css-10dkpmn'): Promise<void> {
    await this.page.click(this.newButton);
    await this.page.waitForLoadState('load');
    
    // Fill title
    await this.page.fill(this.titleInput, title);
    
    // Fill success metrics
    await this.page.fill(this.successMetricsInput, metrics);
    
    // Fill description
    await this.page.fill(this.descriptionInput, description);
    
    // Select color
    await this.page.click(this.colorInput);
    await this.page.click(colorSelector);
    
    // Create
    await this.page.click(this.createButton);
    await this.page.waitForLoadState('load');
  }

  /**
   * Edit a goal by name
   */
  async editGoal(goalName: string, newDescription: string, colorSelector: string = '.MuiBox-root.css-2qgkyg'): Promise<void> {
    // Find and click the action button for the goal
    const goalRow =  this.page.locator('tr', {
  has: this.page.getByText('Auto_Test', { exact: true })
});
    const actionButton = goalRow.locator('[data-testid="action-button"]');
    await actionButton.click();
    await this.page.waitForLoadState('load');
    
    // Click Edit
    await this.page.click('[role="menuitem"]:has-text("Edit")');
    await this.page.waitForLoadState('load');
    
    // Update description
    await this.page.fill(this.descriptionInput, newDescription);
    
    // Change color
    await this.page.click(this.colorInput);
    await this.page.click(colorSelector);
    
    // Update
    await this.page.click(this.updateButton);
    await this.page.waitForLoadState('load');
    
    // Wait for success message
    await this.page.waitForSelector('text=Goal updated successfully', { timeout: 5000 });
  }

  /**
   * Delete a goal by name
   */
  async deleteGoal(goalName: string): Promise<void> {
    // Find and click the action button for the goal
    const goalRow = this.page.locator('tr', {
  has: this.page.getByText(goalName, { exact: true })
});

const actionButton = goalRow.getByTestId('action-button');
    await actionButton.click();
    await this.page.waitForLoadState('load');
    
    // Click Delete
    await this.page.click('[role="menuitem"]:has-text("Delete")');
    await this.page.waitForLoadState('load');
    
    // Confirm delete
    await this.page.click(this.deleteButton);
    await this.page.waitForLoadState('load');
  }

  /**
   * Logout from the application
   */
  async logout(): Promise<void> {
    await this.page.click(this.userMenu);
    await this.page.click(this.logoutButton);
    await this.page.waitForLoadState('load');
  }
}
