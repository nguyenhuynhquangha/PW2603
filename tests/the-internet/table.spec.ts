import { test, expect } from './fixtures/the-internet.fixture'
// import test runner và assertion helper từ Playwright


test.describe('table1 tests', () => {
    let tableData: { firstName: string; lastName: string; due: string }[];

    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/tables');
        const table = await page.locator('#table1');
        const rows = await table.locator('tbody tr');

        tableData = await rows.evaluateAll((rows) => {
            return rows.map((row) => {
                const cells = row.querySelectorAll('td');
                return {
                    firstName: cells[1].innerText,
                    lastName: cells[0].innerText,
                    due: cells[3].innerText.replace('$', ''),
                };
            });
        });
    });

    test('verify fullname of max due person', async () => {
        // find the max due value
        tableData.sort((a, b) => parseFloat(b.due) - parseFloat(a.due));
        const maxDueValue = tableData[0].due;
        const maxDuePerson = tableData.find(person => person.due === maxDueValue);
        const firstName = maxDuePerson?.firstName;
        const lastName = maxDuePerson?.lastName;
        expect(`${firstName} ${lastName}`).toBe('Jason Doe');
    });

    test('verify min due person full name', async () => {
        // find the min due value
        tableData.sort((a, b) => parseFloat(a.due) - parseFloat(b.due));
        const minDueValue = tableData[0].due;
        const minDuePersons = tableData.filter(person => person.due === minDueValue);
        const fullNames = minDuePersons.map(person => `${person.firstName} ${person.lastName}`);
        expect(fullNames).toEqual([ 'John Smith','Tim Conway']);
    });
});


test.describe('table1 tests POM', () => {
    test.beforeEach(async ({ tablePage }) => {
        await tablePage.goto();
        await tablePage.getTable1Data();
    });

    test('verify fullname of max due person - POM', async ({ tablePage }) => {
        expect(await tablePage.getFullNameOfMaxDuePerson()).toBe('Jason Doe');
    });

    test('verify min due person full name - POM',  async ({ tablePage }) => {
        expect(await tablePage.getFullNamesOfMinDuePersons()).toEqual([ 'John Smith','Tim Conway']);
    });
});