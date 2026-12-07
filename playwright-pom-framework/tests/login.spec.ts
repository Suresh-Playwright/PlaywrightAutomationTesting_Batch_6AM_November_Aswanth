import {test,expect} from '../fixtures/custom-fixtures.ts'
test('Verify application title',async({ appPage})=>{

    console.log(appPage);
    expect(appPage).toContain(/Google/)
})