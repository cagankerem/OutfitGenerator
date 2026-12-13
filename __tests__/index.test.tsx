import { render, screen } from '@testing-library/react-native';

import Index from '@/app/index';

test('açılış ekranında Wearther başlığı görünür ve erişilebilirdir', async () => {
  await render(<Index />);

  expect(screen.getByRole('heading', { name: 'Wearther' })).toBeVisible();
});
