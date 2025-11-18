const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/Mortgage');

describe('Mortgage Calculator', () => {
  it('should calculate monthly payment correctly', () => {
    const mortgage = new Mortgage(300000, 3.75, 30, 12);
    expect(mortgage.monthlyPayment()).to.equal('1389.35');
  });

  it('should store principal correctly', () => {
    const mortgage = new Mortgage(250000, 4.5, 15, 12);
    expect(mortgage.principal).to.equal(250000);
  });

  it('should store interest rate correctly', () => {
    const mortgage = new Mortgage(300000, 3.75, 30, 12);
    expect(mortgage.interest).to.equal(3.75);
  });

  it('should calculate quarterly payments correctly', () => {
    const mortgage = new Mortgage(300000, 3.75, 30, 4);
    const payment = mortgage.monthlyPayment();
    expect(payment).to.not.be.null;
  });
});