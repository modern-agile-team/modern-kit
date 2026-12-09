import { vi, describe, it, expect, Mock } from 'vitest';
import { useState } from 'react';
import { fireEvent, screen } from '@testing-library/react';
import { useFocus } from '.';
import { renderSetup } from '../../_internal/test/renderSetup';

const TestComponent = ({
  focusMock,
  blurMock,
}: {
  focusMock: Mock;
  blurMock: Mock;
}) => {
  const { ref, isFocus, setFocus } = useFocus<HTMLInputElement>({
    onFocus: focusMock,
    onBlur: blurMock,
  });

  return (
    <div>
      <input ref={ref} />
      <button onClick={() => setFocus()}>Trigger Button</button>
      <button>Blur Button</button>
      <div>{isFocus ? 'focus' : 'blur'}</div>
    </div>
  );
};

const ToggleTestComponent = ({ autoFocus }: { autoFocus?: boolean }) => {
  const [isVisible, setIsVisible] = useState(false);
  const { ref, isFocus } = useFocus<HTMLInputElement>();

  return (
    <div>
      <button onClick={() => setIsVisible((prev) => !prev)}>toggle</button>
      {isVisible && <input ref={ref} autoFocus={autoFocus} />}
      <div>{isFocus ? 'focus' : 'blur'}</div>
    </div>
  );
};

describe('useFocus', () => {
  it('타겟 요소가 focus, blur 이벤트가 트리거되면 콜백이 호출되야 합니다.', async () => {
    const focusMock = vi.fn();
    const blurMock = vi.fn();

    const { user } = renderSetup(
      <TestComponent focusMock={focusMock} blurMock={blurMock} />
    );

    const textarea = screen.getByRole('textbox');
    const triggerButton = screen.getByRole('button', {
      name: 'Trigger Button',
    });
    const blurButton = screen.getByRole('button', { name: 'Blur Button' });

    // 초기
    expect(screen.getByText('blur')).toBeInTheDocument();
    expect(focusMock).toHaveBeenCalledTimes(0);
    expect(blurMock).toHaveBeenCalledTimes(0);

    // input focus
    await user.click(textarea);

    expect(textarea).toHaveFocus();
    expect(screen.getByText('focus')).toBeInTheDocument();
    expect(focusMock).toHaveBeenCalledTimes(1);

    // input blur
    await user.click(blurButton);

    expect(textarea).not.toHaveFocus();
    expect(screen.getByText('blur')).toBeInTheDocument();
    expect(blurMock).toHaveBeenCalledTimes(1);

    // setFocus를 통한 input focus
    await user.click(triggerButton);

    expect(textarea).toHaveFocus();
    expect(screen.getByText('focus')).toBeInTheDocument();
    expect(focusMock).toHaveBeenCalledTimes(2);
  });

  it('처음 렌더 이후에 나타난 요소의 focus 도 감지해야 합니다.', async () => {
    const { user } = renderSetup(<ToggleTestComponent />);

    await user.click(screen.getByRole('button'));
    await user.click(screen.getByRole('textbox'));

    expect(screen.getByText('focus')).toBeInTheDocument();
  });

  it('연결될 때 이미 포커스된 요소(autoFocus)는 focus 상태로 시작해야 합니다.', async () => {
    const { user } = renderSetup(<ToggleTestComponent autoFocus />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(screen.getByText('focus')).toBeInTheDocument();
  });

  it('포커스 중에 요소가 사라지면 focus 상태가 해제되어야 합니다.', async () => {
    const { user } = renderSetup(<ToggleTestComponent />);

    await user.click(screen.getByRole('button'));
    await user.click(screen.getByRole('textbox'));
    expect(screen.getByText('focus')).toBeInTheDocument();

    // user.click 은 포커스를 버튼으로 옮겨 blur 가 먼저 발생하므로 fireEvent 로 숨깁니다.
    fireEvent.click(screen.getByRole('button'));

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.getByText('blur')).toBeInTheDocument();
  });

  it('ref가 연결되지 않았을 때 setFocus를 호출해도 어떤 동작도 수행하지 않아야 합니다.', async () => {
    const NotConnectedComponent = () => {
      const { isFocus, setFocus } = useFocus<HTMLInputElement>();

      return (
        <div>
          <input />
          <button onClick={() => setFocus()}>Trigger Button</button>
          <div>{isFocus ? 'focus' : 'blur'}</div>
        </div>
      );
    };

    const { user } = renderSetup(<NotConnectedComponent />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('textbox')).not.toHaveFocus();
    expect(screen.getByText('blur')).toBeInTheDocument();
  });
});
