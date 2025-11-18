const express = require('express');
const expect = require('chai').expect;
const path = require('path');
const puppeteer = require('puppeteer');

const app = express();

app.use(express.static(path.join(__dirname, '../../public')));
app.use(express.static(path.join(__dirname, '../../dist')));

const url = 'http://localhost:8888';

describe('End to End Tests', () => {
    let httpServer = null;
    let browser = null;
    let page = null;

    before(async function() {
        this.timeout(10000);
        httpServer = app.listen(8888);
        browser = await puppeteer.launch({ headless: true });
        page = await browser.newPage();
    });

    after(async () => {
        await browser.close();
        httpServer.close();
    });

    it('should contain a <h1> element for the page title', async () => {
        await page.goto(url);
        const headerText = await page.$eval('h1', el => el.innerText);
        expect(headerText).to.not.be.null;
        expect(headerText).to.equal('Mortgage Calculator');
    });

    it('should contain an input for principal', async () => {
        await page.goto(url);
        const input = await page.$('input[name=principal]');
        expect(input).to.not.be.null;
    });

    it('should contain an input for interest rate', async () => {
        await page.goto(url);
        const input = await page.$('input[name=interestRate]');
        expect(input).to.not.be.null;
    });

    it('should contain an input for loan term', async () => {
        await page.goto(url);
        const input = await page.$('input[name=loanTerm]');
        expect(input).to.not.be.null;
    });

    it('should contain a select for period', async () => {
        await page.goto(url);
        const select = await page.$('select[name=period]');
        expect(select).to.not.be.null;
    });

    it('should contain a calculate button', async () => {
        await page.goto(url);
        const button = await page.$('button#calculate');
        expect(button).to.not.be.null;
    });

    it('should contain an output element', async () => {
        await page.goto(url);
        const output = await page.$('#output');
        expect(output).to.not.be.null;
    });

    it('should correctly calculate mortgage', async function() {
        this.timeout(10000);
        await page.goto(url);
        await page.type('input[name=principal]', '300000');
        await page.type('input[name=interestRate]', '3.75');
        await page.type('input[name=loanTerm]', '30');
        await page.select('select[name=period]', '12');
        await page.click('button#calculate');
        await page.waitForSelector('#output');
        const outputText = await page.$eval('#output', el => el.innerText);
        expect(outputText).to.equal('$1389.35');
    });
});