import React from "react";
import Loader from "./Loader";
import { ILoader } from "./_interface";

const LoaderUI = (props: ILoader) => {
  return (
    <div>
      <Loader {...props} />
    </div>
  );
};

export default LoaderUI;
