class EditorPage {

    constructor(page) {

        this.page = page;

        this.firstVideo = page.locator("[href*='/content/'], [href*='/app/content/']").first();

        // Tabs
        this.videoTab = page.getByRole('link', { name: 'Video' });
        this.documentTab = page.getByRole('button', { name: 'Document' });

        // Left panel
        this.generatedDocs = page.getByText('Generated Docs');
        this.stepGuide = page.getByText('Step-by-Step Guide');
        this.createSomethingElse = page.getByText('Create something else');

        // Editor area
        this.documentArea = page.locator('main');

        this.editBtn = page.locator('a[href*="/video/edit"]');
        this.modifyScriptButton = page.getByRole('button', {
            name: /modify script with ai/i
        });

        this.scriptSection = page.getByRole('button', { name: /script/i }).first();

        // Prompt
        this.promptInput = page.getByRole('textbox');

        // Generate
        this.generateButton = page.getByRole('button', {
            name: /Generate/i
        });

        this.scriptPanel = page.getByText(/script/i).first();
        this.timeline = page.getByText(/timeline/i).first();
        this.videoPreview = page.getByText(/preview/i).first();

        // Zoom
        this.zoomBlock = page.getByText('Zoom', {
            exact: true
        }).first();

        this.zoomFunction = page.getByRole('switch').first();

    }

    async openFirstVideo() {
        await this.firstVideo.waitFor({ state: "visible" });
        await this.firstVideo.click();
        await this.videoTab.waitFor({ state: "visible" });  
    }

    async openEditor() {
        await this.editBtn.click();
        await this.page.waitForURL('**/video/edit')
    }



    async clickModifyScript() {
        await this.modifyScriptButton.click();
    }

   async enterPrompt(prompt) {
        await this.promptInput.fill(prompt);
    }


    async clickGenerate() {
        await this.generateButton.click();
    }

    async clickScript() {
        await this.scriptSection.click();
    }

    async getGeneratedScript() {
        return this.getScriptText();
    }

    async getScriptText() {

        const script = this.page.locator(
            'textarea, [contenteditable="true"]'
        ).first();

        await script.waitFor({
            state: 'visible'
        });

        try {
            return await script.inputValue();
        } catch {
            return await script.textContent();
        }
    }
    

    async clickZoom() {
        await this.zoomBlock.click();
        await this.zoomFunction.click();
    }
}
    





module.exports = EditorPage;