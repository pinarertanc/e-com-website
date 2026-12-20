function sum (a:number, b:number){
if(typeof a !== 'number' || typeof b !== 'number'){
  console.error('Expected number input for both values');
  return;
}

  return a+b;
}

describe('sum',()=>{
  it('should calculate sum of two numbers', ()=>{
    expect(sum(1,5)).toBe(6);
  })

  it('Should return undefined if one of the numbers missing',()=>{
    expect(sum(1)).toBe(undefined);
  })

  it('Should return undefined if both values are missing',()=>{
    expect(sum()).toBe(undefined);
  })
})