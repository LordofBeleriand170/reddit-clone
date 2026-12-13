export const prevStep = () => {
  if (step === 1) {
    setModal(false);
  } else {
    setStep(step - 1);
  }
};
