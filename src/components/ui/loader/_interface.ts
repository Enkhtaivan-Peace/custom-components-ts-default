import { IVariant } from "styles/styleTypes";

interface ILoaderVersion {
  ovalSpin?: boolean;
  ringSpin?: boolean;
  fbSpin?: boolean;
  heartSpin?: boolean;
  fullRingSpin?: boolean;
  rollerSpin?: boolean;
  v7?: boolean;
  v8?: boolean;
  v9?: boolean;
  v10?: boolean;
  v11?: boolean;
  v12?: boolean;
}

export interface ILoader extends ILoaderVersion, IVariant {}
