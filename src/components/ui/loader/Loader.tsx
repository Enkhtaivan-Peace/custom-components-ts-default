import React from "react";
import FbSpin from "./spinners/FbSpin";
import FullRingSpin from "./spinners/FullRingSpin";
import HeartSpin from "./spinners/HeartSpin";
import OvalSpinner from "./spinners/OvalSpinner";
import RingSpin from "./spinners/RingSpin";
import RollerSpin from "./spinners/RollerSpin";
import { ILoader } from "./_interface";
import { LoaderStyled } from "./_style";
const Loader = (props: ILoader) => {
  const { ovalSpin, ringSpin, fbSpin, heartSpin, fullRingSpin, rollerSpin } =
    props;
  const checkRender = () => {
    if (ovalSpin) return <OvalSpinner />;
    else if (ringSpin) return <RingSpin />;
    else if (fbSpin) return <FbSpin />;
    else if (heartSpin) return <HeartSpin />;
    else if (fullRingSpin) return <FullRingSpin />;
    else if (rollerSpin) return <RollerSpin />;
  };
  return <LoaderStyled {...props}>{checkRender()}</LoaderStyled>;
};

export default Loader;
