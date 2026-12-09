import { extractNumber, formatNumberWithCommas } from '@modern-kit/utils';
import { screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { renderSetup } from '../../_internal/test/renderSetup';
import { useFormattedInput } from '.';

const formatAmount = (value: string) =>
  value === '' ? '' : formatNumberWithCommas(value);

const TestComponent = ({ initialValue = '' }: { initialValue?: string }) => {
  const [amount, setAmount] = useState(initialValue);
  const { formattedValue, onChange, setRawValue } = useFormattedInput({
    value: amount,
    onValueChange: setAmount,
    format: formatAmount,
    parse: extractNumber,
  });

  return (
    <>
      <input value={formattedValue} onChange={onChange} />
      <button onClick={() => setRawValue('')}>reset</button>
      <p data-testid="raw">{amount}</p>
    </>
  );
};

const UncontrolledTestComponent = () => {
  const { formattedValue, onChange, rawValue } = useFormattedInput({
    defaultValue: '1000',
    format: formatAmount,
    parse: extractNumber,
  });

  return (
    <>
      <input value={formattedValue} onChange={onChange} />
      <p data-testid="raw">{rawValue}</p>
    </>
  );
};

describe('useFormattedInput', () => {
  it('입력값은 형식을 입혀 보여주고, 바깥에는 포맷 전 값을 넘겨야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.type(input, '1234567');

    expect(input).toHaveValue('1,234,567');
    expect(screen.getByTestId('raw')).toHaveTextContent('1234567');
  });

  it('중간에 입력해 형식 문자가 늘어나도 커서는 입력한 글자 뒤에 있어야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent initialValue="100" />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.type(input, '5', {
      initialSelectionStart: 1,
      initialSelectionEnd: 1,
    });

    expect(input).toHaveValue('1,500');
    expect(input.selectionStart).toBe(3);
  });

  it('형식 문자 뒤에서 Backspace를 누르면 형식 문자 앞 글자를 지워야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent initialValue="1500" />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.type(input, '{Backspace}', {
      initialSelectionStart: 2,
      initialSelectionEnd: 2,
    });

    expect(input).toHaveValue('500');
    expect(input.selectionStart).toBe(0);
    expect(screen.getByTestId('raw')).toHaveTextContent(/^500$/);
  });

  it('형식 문자 앞에서 Delete를 누르면 형식 문자 뒤 글자를 지워야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent initialValue="1500" />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.type(input, '{Delete}', {
      initialSelectionStart: 1,
      initialSelectionEnd: 1,
    });

    expect(input).toHaveValue('100');
    expect(input.selectionStart).toBe(1);
    expect(screen.getByTestId('raw')).toHaveTextContent(/^100$/);
  });

  it('포맷하며 바뀐 값은 바깥 값에도 같게 반영되어야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.type(input, '05');

    expect(input).toHaveValue('5');
    expect(screen.getByTestId('raw')).toHaveTextContent(/^5$/);
  });

  it('onValueChange에는 포맷 전 값과 포맷된 값을 함께 넘겨야 합니다.', async () => {
    const onValueChange = vi.fn();
    const Component = () => {
      const { formattedValue, onChange } = useFormattedInput({
        onValueChange,
        format: formatAmount,
        parse: extractNumber,
      });
      return <input value={formattedValue} onChange={onChange} />;
    };
    const { user } = renderSetup(<Component />);

    await user.type(screen.getByRole('textbox'), '1234');

    expect(onValueChange).toHaveBeenLastCalledWith('1234', '1,234');
  });

  it('setRawValue로 값을 바꿀 수 있어야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent initialValue="10000" />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.click(screen.getByRole('button', { name: 'reset' }));

    expect(input).toHaveValue('');
    expect(screen.getByTestId('raw')).toBeEmptyDOMElement();
  });

  it('uncontrolled에서는 rawValue로 포맷 전 값을 읽을 수 있어야 합니다.', async () => {
    const { user } = renderSetup(<UncontrolledTestComponent />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    expect(input).toHaveValue('1,000');

    await user.type(input, '0');

    expect(input).toHaveValue('10,000');
    expect(screen.getByTestId('raw')).toHaveTextContent('10000');
  });
});
