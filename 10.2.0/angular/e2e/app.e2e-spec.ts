import { SmartHRSystemTemplatePage } from './app.po';

describe('SmartHRSystem App', function () {
    let page: SmartHRSystemTemplatePage;

    beforeEach(() => {
        page = new SmartHRSystemTemplatePage();
    });

    it('should display message saying app works', () => {
        page.navigateTo();
        expect(page.getParagraphText()).toEqual('app works!');
    });
});
