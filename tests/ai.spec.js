const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const EditorPage = require('../pages/EditorPage');

const { validateScript } = require('../utils/llmValidator');

test('AI Script Modification Validation', async ({ page }) => {

    const login = new LoginPage(page);
    const editor = new EditorPage(page);

    await login.navigate();

    await login.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );
    await login.verifyLoginSuccess();

    await editor.openFirstVideo();
    await editor.clickScript();

 const originalScript = await editor.getScriptText();

    console.log('\n==============================');
    console.log('ORIGINAL SCRIPT');
    console.log('==============================');
    console.log(originalScript);

    const prompts = [
        'Make this more professional',
        'Make this more conversational',
        'Make this script more concise',
        'Simplify the language'
    ];
    for (const prompt of prompts) {

        console.log('\n==============================');
        console.log(`PROMPT: ${prompt}`);
        console.log('==============================');

        // Open Modify Script with AI
        await editor.clickModifyScript();

        // Enter prompt
        await editor.enterPrompt(prompt);

        // Generate modified script
        await editor.clickGenerate();

        // Wait for generated script
        const modifiedScript = await editor.getGeneratedScript();

        console.log('\nMODIFIED SCRIPT');
        console.log('------------------------------');
        console.log(modifiedScript);

        // Basic UI validation
        expect(modifiedScript).toBeTruthy();
        expect(modifiedScript.trim().length).toBeGreaterThan(0);


        const validationResult = await validateScript(
            originalScript,
            modifiedScript,
            prompt
        );

        console.log('\nLLM VALIDATION');
        console.log('------------------------------');
        console.log(validationResult);

        // Fail test if LLM determines output is invalid
        expect(validationResult.isValid).toBe(true);

    }
});