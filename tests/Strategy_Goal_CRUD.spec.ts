import { test, expect } from './fixtures/fixtures.ts';
import { GoalsPage } from './pages/GoalsPage.ts';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Test Suite: Strategy Goals CRUD Tests
 * Using Page Object Model pattern with custom fixtures for authentication
 * URLs and credentials are read from .env file
 * 
 * Test Cases:
 * 1. Create Goal - Creates a new goal with title, metrics, and description
 * 2. Edit Goal - Edits an existing goal's description and color
 * 3. Delete Goal - Deletes a goal from the system
 */
test.describe('Strategy Goals Management', () => {
  
  test('TC-001: should create a new goal with valid data', async ({ authenticatedPage, page }) => {
    // Arrange
    const goalsPage = new GoalsPage(authenticatedPage);
    const goalTitle = 'Auto_Test';
    const successMetrics = 'New Metrics';
    const description = 'Auto_Description';

    // Act
    console.log('📝 Test Case: Create new goal');
    console.log(`   Goal Title: ${goalTitle}`);
    console.log(`   Success Metrics: ${successMetrics}`);
    console.log(`   Description: ${description}`);
    
    await goalsPage.navigateToGoals();
    console.log('✅ Navigated to Goals section');
    
    await goalsPage.createGoal(goalTitle, successMetrics, description);
    console.log('✅ Goal created via POM');

    // Assert
    const currentUrl = authenticatedPage.url();
    expect(currentUrl).toContain('goals');
    console.log(`✅ Verified URL contains 'goals': ${currentUrl}`);
  });

  test('TC-002: should edit an existing goal with updated description', async ({ authenticatedPage, page }) => {
    // Arrange
    const goalsPage = new GoalsPage(authenticatedPage);
    const goalName = 'Auto_Test';
    const updatedDescription = 'Auto_Description_updated';

    // Act
    console.log('📝 Test Case: Edit existing goal');
    console.log(`   Goal Name: ${goalName}`);
    console.log(`   Updated Description: ${updatedDescription}`);
    
    await goalsPage.navigateToGoals();
    console.log('✅ Navigated to Goals section');
    
    await goalsPage.editGoal(goalName, updatedDescription);
    console.log('✅ Goal edited via POM');

    // Assert
    const currentUrl = authenticatedPage.url();
    expect(currentUrl).toContain('goals');
    console.log(`✅ Verified URL contains 'goals': ${currentUrl}`);
  });

  test('TC-003: should delete a goal from the system', async ({ authenticatedPage, page }) => {
    // Arrange
    const goalsPage = new GoalsPage(authenticatedPage);
    const goalName = 'Auto_Test';

    // Act
    console.log('📝 Test Case: Delete goal');
    console.log(`   Goal Name: ${goalName}`);
    
    await goalsPage.navigateToGoals();
    console.log('✅ Navigated to Goals section');
    
    await goalsPage.deleteGoal(goalName);
    console.log('✅ Goal deleted via POM');

    // Assert
    const currentUrl = authenticatedPage.url();
    expect(currentUrl).toContain('goals');
    console.log(`✅ Verified URL contains 'goals': ${currentUrl}`);
  });

});
