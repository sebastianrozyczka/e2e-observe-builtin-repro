import { expect, test } from 'e2e';

test('locate on a page that replaced Map', async ({ screen }) => {
  await screen.navigate('/');
  await expect(screen.getByRole('button', { name: 'Save' })).toHaveCount(1);
});

test('screen.tree on a page that replaced Map', async ({ screen }) => {
  await screen.navigate('/');
  await screen.tree();
});
