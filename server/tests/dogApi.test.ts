import { describe, expect, it } from 'vitest';

describe('Dog API - Random Dog', () => {
  it('should return random dog image successfully', async () => {
    const response = await fetch('http://localhost:5000/api/dogs/random');
    const body : any = await response.json();

    //Positive api test case
    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data).toBeDefined();
    expect(body.data.imageUrl).toBeDefined();
    expect(typeof body.data.imageUrl).toBe('string');
  });
});

describe('Dog API - Invalid', () => {
  it('should return 404 and correct error message', async () => {
    const response = await fetch('http://localhost:5000/api/dogs/invalid');
    const body: any = await response.json();

    expect(response.status).toBe(404);
    expect(body).toBeDefined();
    expect(body.error).toBeDefined();    
    expect(body.error).toBe('Route not found');
  });
});