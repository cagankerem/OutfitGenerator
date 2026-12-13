import { cn } from '@/lib/utils';

test('koşullu sınıfları birleştirirken çakışan değerlerden sonuncusunu kullanır', () => {
  const classes = cn('text-base text-foreground', { 'font-bold': true, hidden: false }, [
    'text-4xl',
    'text-primary',
  ]);

  expect(classes).toBe('font-bold text-4xl text-primary');
});
