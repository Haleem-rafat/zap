import { Button, PinCode, Timer, TostMessage } from '@UI/index';
import { ICustomError } from '@app/api/api-types';
import { ROUTES } from '@constants/routes';
import authService from '@services/auth.service';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AuthLayout from './_Components/AuthLayout';

const LENGTH = 6;
const TIMER_DURATION = 2000; // 2 minutes in seconds

export default function Verification() {
  const [isloading, setIsLoading] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [isTimerStarted, setIsTimerStarted] = useState(false);
  const [pinCodeEntered, setPinCodeEntered] = useState(false);

  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.values?.email;

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const handelOnSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);
    authService
      .verifyEmail({ email: email, code: pinCode })
      .then((data) => {
        navigate(ROUTES.RESETPASSWORD, { state: { accessToken: data } });
      })
      .catch((error: AxiosError<ICustomError>) => {
        setIsInvalid(true);
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleResendCode = (e) => {
    setIsTimerStarted(false);
    localStorage.setItem('timer', TIMER_DURATION.toString());
    authService
      .forgetPassword({ email })
      .then((data) => {
        toast.success('Search your email for the verification code ');
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleTimeout = () => {
    setIsTimerStarted(true);
  };

  const handlePinCodeChange = (code) => {
    setPinCode(code);
    setPinCodeEntered(!!code);
  };

  return (
    <>
      <AuthLayout>
        <div className="auth-card w-full rounded-2xl bg-white/80 px-4 py-10 sm:w-[585px] md:px-20">
          <div className="flex flex-col items-center justify-center gap-8">
            {/* title */}
            <div className="flex flex-col gap-4 text-center text-primary">
              <p className="text-3xl">Verification</p>
              <p className="text-lg">
                We’ve sent an Email with a verification code to your email {email}
              </p>
            </div>
            {/* form */}
            <div className="w-full">
              <form
                className="flex flex-col items-center gap-8 text-center"
                onSubmit={(e) => handelOnSubmit(e)}>
                <PinCode
                  length={LENGTH}
                  setPinCode={handlePinCodeChange}
                  pinCode={pinCode}
                  isInvalid={isInvalid}
                />
                <div className="flex">
                  Send code again in
                  {isTimerStarted ? (
                    <button
                      type="button"
                      className="px-1 text-primary-Variant underline"
                      onClick={handleResendCode}>
                      Resend Code
                    </button>
                  ) : (
                    !isTimerStarted && <Timer duration={TIMER_DURATION} onTimeout={handleTimeout} />
                  )}
                </div>

                <Button
                  disabled={!pinCodeEntered}
                  type="submit"
                  className="h-[48px]"
                  loading={isloading}>
                  Verify
                </Button>
              </form>
            </div>
          </div>
        </div>
      </AuthLayout>
    </>
  );
}
