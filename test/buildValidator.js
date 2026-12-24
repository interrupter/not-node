const expect = require('chai').expect,
	validators = require('./validators.js'),
	buildValidator = require('../src/model/buildValidator');


describe('BuildValidator', function() {
	it('Simple', function() {
		var validator = buildValidator(validators.title);
		expect(validator).to.have.lengthOf(1);
		expect(validator[0]).to.have.keys(['validator', 'message']);
		expect(validator[0].message).to.deep.equal(validators.title[0].message);
	});

	it('isLength rule enforces the min/max length', function() {
		var validator = buildValidator(validators.title);
		expect(validator[0].validator('ab')).to.be.false;
		expect(validator[0].validator('abc')).to.be.true;
		expect(validator[0].validator(new Array(501).join('x'))).to.be.true;
		expect(validator[0].validator(new Array(502).join('x'))).to.be.false;
	});

	it('isNumeric rule accepts only numbers', function() {
		var validator = buildValidator(validators.tripleID);
		expect(validator[0].validator('12345')).to.be.true;
		expect(validator[0].validator('abc')).to.be.false;
	});

	it('objectId rule enforces the length', function() {
		var validator = buildValidator(validators.objectId);
		expect(validator[0].validator(new Array(11).join('x'))).to.be.true;
		expect(validator[0].validator('short')).to.be.false;
	});

	it('text rule rejects empty and enforces the length', function() {
		var validator = buildValidator(validators.text);
		expect(validator[0].validator('a')).to.be.true;
		expect(validator[0].validator('')).to.be.false;
	});
});