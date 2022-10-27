export interface IMultiStepFormContext {
  page: number;
  setPageValue: (value: number) => void;
  handleNext: () => void;
  handlePrevious: () => void;
  formData: any;
  setFormDataValues: (values: any) => void;
}
export interface IMStepForm {}
