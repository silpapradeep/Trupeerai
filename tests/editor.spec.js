const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const EditorPage = require('../pages/EditorPage');

test('Navigate to editor and verify page loads', async ({ page }) => {
    const login = new LoginPage(page);
    const editor = new EditorPage(page);

    // Login
    await login.navigate();
    await login.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );
    await login.verifyLoginSuccess();

    // Open existing video
    await editor.openFirstVideo();
    await editor.openEditor();

    // DEBUG
    const buttons = page.locator(
        'button.text-sm.w-\\[36px\\].h-\\[36px\\].text-blue-750'
    );

    console.log('Button count:', await buttons.count());

    for (let i = 0; i < await buttons.count(); i++) {
        console.log(
            `Button ${i}:`,
            await buttons.nth(i).evaluate(el => el.outerHTML)
        );
    }

    await editor.clickModifyScript();

    // Verify editor is loaded
    await expect(editor.scriptPanel).toBeVisible();
    await expect(editor.timeline).toBeVisible();
    await expect(editor.videoPreview).toBeVisible();
});


test('Modify Script with AI and verify modified script is displayed', async ({ page }) => {
    const login = new LoginPage(page);
    const editor = new EditorPage(page);

    // Login
    await login.navigate();
    await login.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );
    await login.verifyLoginSuccess();

    // Open existing video
    await editor.openFirstVideo();
    await editor.openEditor();

    // Capture original script BEFORE modification
    const originalScript = await editor.getScriptText();

    expect(
        originalScript.trim().length,
        'Original script should not be empty before AI modification'
    ).toBeGreaterThan(0);

    // Open Modify Script with AI
    await editor.clickModifyScript();

    // Enter prompt
    await editor.enterPrompt('Make this script more concise');

    // Generate modified script
    await editor.clickGenerate();

    // Wait for modified script
    const modifiedScript = await editor.getScriptText();

    // Verify modified script exists
    expect(
        modifiedScript.trim().length,
        'Modified script should not be empty'
    ).toBeGreaterThan(0);

    // Verify script actually changed
    expect(
        modifiedScript.trim(),
        'AI modification should change the original script'
    ).not.toBe(originalScript.trim());
});


test('Apply Zoom block in video editor', async ({ page }) => {
    const login = new LoginPage(page);
    const editor = new EditorPage(page);

    // Login
    await login.navigate();
    await login.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );
    await login.verifyLoginSuccess();

    // Open existing video
    await editor.openFirstVideo();
    await editor.openEditor();

    // Click Zoom
    await editor.clickZoom();

    // Verify Zoom block is visible
    await expect(
        editor.zoomBlock,
        'Zoom block should be visible after applying zoom'
    ).toBeVisible();
});