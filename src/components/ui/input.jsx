import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from './input-otp';

function App() {
  return (
    <InputOTP
      maxLength={6}
      containerClassName="flex gap-2"
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSeparator />
        <InputOTPSlot index={1} />
        <InputOTPSeparator />
        <InputOTPSlot index={2} />
        <InputOTPSeparator />
        <InputOTPSlot index={3} />
        <InputOTPSeparator />
        <InputOTPSlot index={4} />
        <InputOTPSeparator />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

export default App;